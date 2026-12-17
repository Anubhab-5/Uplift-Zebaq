import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, asc, desc, eq, gte, inArray, like, lt, or, sql, sum } from 'drizzle-orm';
import { DB } from '../db/db.module.js';
import type { Db } from '../db/client.js';
import { automations, checkins, expenses, gyms, members, payments, plans, products, users, weightLogs } from '../db/schema.js';
import { addDays, monthKey, monthLabel, monthStart, prettyDate, today } from '../common/dates.js';
import { memberStatus, type MemberStatus } from '../common/member-status.js';

type PayMethod = 'UPI AutoPay' | 'UPI' | 'Card' | 'Cash';

/**
 * Everything a gym owner or staff member does. Every query is filtered by gymId,
 * which comes from the login token (never from the request body).
 */
@Injectable()
export class GymService {
  constructor(@Inject(DB) private readonly db: Db) {}

  /* ---------- helpers ---------- */

  private async planMap(gymId: number) {
    const rows = await this.db.select().from(plans).where(eq(plans.gymId, gymId));
    return new Map(rows.map((p) => [p.id, p]));
  }

  private async allMembers(gymId: number) {
    const [rows, pm] = await Promise.all([this.db.select().from(members).where(eq(members.gymId, gymId)), this.planMap(gymId)]);
    const now = today();
    return rows.map((m) => {
      const plan = pm.get(m.planId);
      const st = memberStatus(m, plan?.price ?? 0, now);
      return { ...m, planName: plan?.name ?? '—', planPrice: plan?.price ?? 0, ...st, expiresLabel: prettyDate(m.expiresAt) };
    });
  }

  private async sumPaid(gymId: number, from: string, to: string) {
    const [r] = await this.db
      .select({ total: sum(payments.amount) })
      .from(payments)
      .where(and(eq(payments.gymId, gymId), eq(payments.status, 'Paid'), gte(payments.paidAt, `${from} 00:00:00`), lt(payments.paidAt, `${to} 00:00:00`)));
    return Number(r?.total ?? 0);
  }

  async gym(gymId: number) {
    const [g] = await this.db.select().from(gyms).where(eq(gyms.id, gymId)).limit(1);
    if (!g) throw new NotFoundException('Gym not found');
    const [owner] = await this.db.select({ name: users.name }).from(users).where(and(eq(users.gymId, gymId), eq(users.role, 'owner'))).limit(1);
    return { ...g, ownerName: owner?.name ?? '' };
  }

  /* ---------- dashboard ---------- */

  async dashboard(gymId: number) {
    const now = today();
    const thisMonth = monthStart(0);
    const nextMonth = monthStart(1);
    const lastMonth = monthStart(-1);
    const dayOfMonth = Number(now.slice(8, 10));

    const [gym, list, collected, lastMonthSameDays] = await Promise.all([
      this.gym(gymId),
      this.allMembers(gymId),
      this.sumPaid(gymId, thisMonth, nextMonth),
      this.sumPaid(gymId, lastMonth, addDays(lastMonth, dayOfMonth)),
    ]);

    const valid = list.filter((m) => m.status === 'Active' || m.status === 'Due soon');
    const attention = list
      .filter((m) => m.status === 'Overdue' || m.status === 'Due soon')
      .sort((a, b) => a.daysLeft - b.daysLeft)
      .slice(0, 6);
    const dueThisWeek = list.filter((m) => m.status === 'Due soon' || m.status === 'Overdue');

    // Check-ins per day for the last 7 days
    const weekStart = addDays(now, -6);
    const ciRows = await this.db
      .select({ day: sql<string>`DATE(${checkins.at})`, n: sql<number>`COUNT(*)` })
      .from(checkins)
      .where(and(eq(checkins.gymId, gymId), gte(checkins.at, `${weekStart} 00:00:00`)))
      .groupBy(sql`DATE(${checkins.at})`);
    const ciMap = new Map(ciRows.map((r) => [String(r.day).slice(0, 10), Number(r.n)]));
    const week = Array.from({ length: 7 }, (_, i) => {
      const d = addDays(weekStart, i);
      return { day: d, label: 'SMTWTFS'[new Date(d + 'T00:00:00').getDay()], count: ciMap.get(d) ?? 0 };
    });

    // Revenue for the last 7 months
    const revRows = await this.db
      .select({ m: sql<string>`DATE_FORMAT(${payments.paidAt}, '%Y-%m')`, total: sum(payments.amount) })
      .from(payments)
      .where(and(eq(payments.gymId, gymId), eq(payments.status, 'Paid'), gte(payments.paidAt, `${monthStart(-6)} 00:00:00`)))
      .groupBy(sql`DATE_FORMAT(${payments.paidAt}, '%Y-%m')`);
    const revMap = new Map(revRows.map((r) => [r.m, Number(r.total)]));
    const revenue = Array.from({ length: 7 }, (_, i) => {
      const key = monthKey(monthStart(i - 6));
      return { month: key, label: monthLabel(key), total: revMap.get(key) ?? 0 };
    });

    // Renewal rate: of members whose plan ended in the last 90 days, how many renewed
    const ended = list.filter((m) => m.daysLeft < 0 && m.daysLeft >= -90).length;
    const renewedRecently = list.filter((m) => m.daysLeft >= 0 && m.daysLeft <= 90).length;
    const renewalRate = renewedRecently + ended ? renewedRecently / (renewedRecently + ended) : 0;

    const joinedThisMonth = list.filter((m) => m.joinedAt >= thisMonth).length;
    const autos = await this.db.select({ enabled: automations.enabled, sent: automations.sentThisMonth }).from(automations).where(eq(automations.gymId, gymId));

    return {
      gym,
      collectedThisMonth: collected,
      collectedDelta: lastMonthSameDays ? Math.round(((collected - lastMonthSameDays) / lastMonthSameDays) * 1000) / 10 : 0,
      activeMembers: valid.length,
      dueThisWeek: dueThisWeek.reduce((a, m) => a + m.due, 0),
      dueCount: dueThisWeek.length,
      checkInsToday: week[6].count,
      checkInsDelta: week[5].count ? Math.round(((week[6].count - week[5].count) / week[5].count) * 1000) / 10 : 0,
      newJoins: joinedThisMonth,
      renewalRate,
      week,
      revenue,
      attention: attention.map((m) => this.memberCard(m)),
      automationsOn: autos.filter((a) => a.enabled).length,
      whatsapp: { used: gym.whatsappUsed, credit: gym.whatsappCredit, messages: autos.reduce((a, x) => a + x.sent, 0) },
    };
  }

  /* ---------- members ---------- */

  private memberCard(m: Awaited<ReturnType<GymService['allMembers']>>[number]) {
    return {
      id: m.id,
      name: m.name,
      phone: m.phone,
      plan: m.planName,
      status: m.status,
      due: m.due,
      daysLeft: m.daysLeft,
      expires: m.expiresLabel,
      autopay: m.autopay,
      trainer: m.trainer,
      goal: m.goal,
    };
  }

  async listMembers(gymId: number, q?: string, status?: MemberStatus) {
    let list = await this.allMembers(gymId);
    if (q) {
      const needle = q.toLowerCase();
      list = list.filter((m) => m.name.toLowerCase().includes(needle) || m.phone.includes(q));
    }
    const counts = { Active: 0, 'Due soon': 0, Overdue: 0, Expired: 0, Frozen: 0 } as Record<MemberStatus, number>;
    for (const m of list) counts[m.status]++;
    if (status) list = list.filter((m) => m.status === status);

    // Streak = consecutive days with a check-in, ending today or yesterday (only for the rows we return)
    const page = list.sort((a, b) => a.name.localeCompare(b.name)).slice(0, 200);
    const streaks = await this.streaks(gymId, page.map((m) => m.id));
    return { counts, total: list.length, members: page.map((m) => ({ ...this.memberCard(m), streak: streaks.get(m.id) ?? 0 })) };
  }

  private async streaks(gymId: number, ids: number[]) {
    const out = new Map<number, number>();
    if (!ids.length) return out;
    const rows = await this.db
      .select({ memberId: checkins.memberId, day: sql<string>`DATE(${checkins.at})` })
      .from(checkins)
      .where(and(eq(checkins.gymId, gymId), inArray(checkins.memberId, ids), gte(checkins.at, `${addDays(today(), -30)} 00:00:00`)))
      .groupBy(checkins.memberId, sql`DATE(${checkins.at})`);
    const byMember = new Map<number, Set<string>>();
    for (const r of rows) {
      if (!byMember.has(r.memberId)) byMember.set(r.memberId, new Set());
      byMember.get(r.memberId)!.add(String(r.day).slice(0, 10));
    }
    for (const [id, days] of byMember) {
      let d = days.has(today()) ? today() : addDays(today(), -1);
      let n = 0;
      while (days.has(d)) {
        n++;
        d = addDays(d, -1);
      }
      out.set(id, n);
    }
    return out;
  }

  async member(gymId: number, id: number) {
    const list = await this.allMembers(gymId);
    const m = list.find((x) => x.id === id);
    if (!m) throw new NotFoundException('Member not found');
    const [weights, history, visits, streak] = await Promise.all([
      this.db.select().from(weightLogs).where(and(eq(weightLogs.gymId, gymId), eq(weightLogs.memberId, id))).orderBy(asc(weightLogs.loggedAt)),
      this.db.select().from(payments).where(and(eq(payments.gymId, gymId), eq(payments.memberId, id))).orderBy(desc(payments.paidAt)).limit(10),
      this.db
        .select({ n: sql<number>`COUNT(*)` })
        .from(checkins)
        .where(and(eq(checkins.gymId, gymId), eq(checkins.memberId, id), gte(checkins.at, `${monthStart(0)} 00:00:00`))),
      this.streaks(gymId, [id]),
    ]);
    return {
      ...this.memberCard(m),
      joined: prettyDate(m.joinedAt),
      frozen: m.frozen,
      planId: m.planId,
      planPrice: m.planPrice,
      visitsThisMonth: Number(visits[0]?.n ?? 0),
      streak: streak.get(id) ?? 0,
      weights: weights.map((w) => Number(w.weightKg)),
      payments: history.map((p) => ({ id: p.id, amount: p.amount, method: p.method, status: p.status, date: prettyDate(p.paidAt) })),
    };
  }

  async addMember(gymId: number, input: { name: string; phone: string; planId: number; autopay: boolean; method: PayMethod; trainer?: string; goal?: string }) {
    const pm = await this.planMap(gymId);
    const plan = pm.get(input.planId);
    if (!plan) throw new BadRequestException('Choose one of your plans');
    const [dupe] = await this.db.select({ id: members.id }).from(members).where(and(eq(members.gymId, gymId), eq(members.phone, input.phone))).limit(1);
    if (dupe) throw new ConflictException('A member with this number already exists');

    const now = today();
    const id = await this.db.transaction(async (tx) => {
      const [{ id }] = await tx
        .insert(members)
        .values({ gymId, name: input.name, phone: input.phone, planId: plan.id, joinedAt: now, expiresAt: addDays(now, plan.durationDays), autopay: input.autopay, trainer: input.trainer ?? '', goal: input.goal ?? '' })
        .$returningId();
      await tx.insert(payments).values({ gymId, memberId: id, planId: plan.id, amount: plan.price, method: input.method, status: 'Paid', paidAt: this.nowTs() });
      await tx.update(automations).set({ sentThisMonth: sql`${automations.sentThisMonth} + 1` }).where(and(eq(automations.gymId, gymId), eq(automations.key, 'welcome'), eq(automations.enabled, true)));
      return id;
    });
    // TODO: queue the WhatsApp welcome message + GST invoice here.
    return this.member(gymId, id);
  }

  async renew(gymId: number, id: number, method: PayMethod) {
    const [m] = await this.db.select().from(members).where(and(eq(members.gymId, gymId), eq(members.id, id))).limit(1);
    if (!m) throw new NotFoundException('Member not found');
    const plan = (await this.planMap(gymId)).get(m.planId);
    if (!plan) throw new BadRequestException('This member has no valid plan');
    // Renewal starts from the later of today and the current expiry, so early renewals don't lose days.
    const from = m.expiresAt > today() ? m.expiresAt : today();
    await this.db.transaction(async (tx) => {
      await tx.update(members).set({ expiresAt: addDays(from, plan.durationDays), frozen: false }).where(eq(members.id, id));
      await tx.insert(payments).values({ gymId, memberId: id, planId: plan.id, amount: plan.price, method, status: 'Paid', paidAt: this.nowTs() });
    });
    return this.member(gymId, id);
  }

  async updateMember(gymId: number, id: number, patch: { frozen?: boolean; autopay?: boolean; trainer?: string; goal?: string; planId?: number }) {
    if (patch.planId && !(await this.planMap(gymId)).has(patch.planId)) throw new BadRequestException('Choose one of your plans');
    const res = await this.db.update(members).set(patch).where(and(eq(members.gymId, gymId), eq(members.id, id)));
    if (!res[0].affectedRows) throw new NotFoundException('Member not found');
    return this.member(gymId, id);
  }

  /* ---------- check-ins ---------- */

  async checkIn(gymId: number, memberId: number) {
    const list = await this.allMembers(gymId);
    const m = list.find((x) => x.id === memberId);
    if (!m) throw new NotFoundException('Member not found');
    if (m.status === 'Expired' || m.status === 'Overdue') throw new BadRequestException(`${m.name}'s membership has ended. Renew to check in.`);
    if (m.status === 'Frozen') throw new BadRequestException(`${m.name}'s membership is frozen`);
    await this.db.insert(checkins).values({ gymId, memberId, at: this.nowTs() });
    return { ok: true, name: m.name };
  }

  async recentCheckins(gymId: number) {
    const rows = await this.db
      .select({ id: checkins.id, at: checkins.at, name: members.name, memberId: members.id })
      .from(checkins)
      .innerJoin(members, eq(members.id, checkins.memberId))
      .where(and(eq(checkins.gymId, gymId), gte(checkins.at, `${today()} 00:00:00`)))
      .orderBy(desc(checkins.at))
      .limit(8);
    return rows.map((r) => ({ ...r, time: String(r.at).slice(11, 16) }));
  }

  /* ---------- plans ---------- */

  async listPlans(gymId: number) {
    const [rows, counts] = await Promise.all([
      this.db.select().from(plans).where(and(eq(plans.gymId, gymId), eq(plans.active, true))).orderBy(asc(plans.price)),
      this.db
        .select({ planId: members.planId, n: sql<number>`COUNT(*)` })
        .from(members)
        .where(and(eq(members.gymId, gymId), gte(members.expiresAt, today())))
        .groupBy(members.planId),
    ]);
    const cm = new Map(counts.map((c) => [c.planId, Number(c.n)]));
    return rows.map((p) => ({ ...p, members: cm.get(p.id) ?? 0 }));
  }

  async createPlan(gymId: number, input: { name: string; price: number; durationDays: number; durationLabel: string }) {
    await this.db.insert(plans).values({ gymId, ...input });
    return this.listPlans(gymId);
  }

  /* ---------- money ---------- */

  async listPayments(gymId: number, limit = 30) {
    const rows = await this.db
      .select({ id: payments.id, amount: payments.amount, method: payments.method, status: payments.status, paidAt: payments.paidAt, member: members.name, memberId: members.id, plan: plans.name })
      .from(payments)
      .innerJoin(members, eq(members.id, payments.memberId))
      .leftJoin(plans, eq(plans.id, payments.planId))
      .where(eq(payments.gymId, gymId))
      .orderBy(desc(payments.paidAt))
      .limit(limit);
    const thisMonth = monthStart(0);
    const [collected, pending, autopay] = await Promise.all([
      this.sumPaid(gymId, thisMonth, monthStart(1)),
      this.db
        .select({ total: sum(payments.amount) })
        .from(payments)
        .where(and(eq(payments.gymId, gymId), or(eq(payments.status, 'Pending'), eq(payments.status, 'Failed')), gte(payments.paidAt, `${thisMonth} 00:00:00`))),
      this.db
        .select({ on: sql<number>`SUM(${members.autopay})`, all: sql<number>`COUNT(*)` })
        .from(members)
        .where(and(eq(members.gymId, gymId), gte(members.expiresAt, today()))),
    ]);
    return {
      collectedThisMonth: collected,
      pendingThisMonth: Number(pending[0]?.total ?? 0),
      autopayShare: Number(autopay[0]?.all) ? Number(autopay[0].on) / Number(autopay[0].all) : 0,
      autopayMissing: Number(autopay[0]?.all ?? 0) - Number(autopay[0]?.on ?? 0),
      payments: rows.map((r) => ({ ...r, plan: r.plan ?? '—', date: prettyDate(r.paidAt) + ' · ' + String(r.paidAt).slice(11, 16) })),
    };
  }

  async accounts(gymId: number) {
    const month = today().slice(0, 7);
    const [income, exp, revenue, store] = await Promise.all([
      this.sumPaid(gymId, monthStart(0), monthStart(1)),
      this.db.select().from(expenses).where(and(eq(expenses.gymId, gymId), eq(expenses.month, month))),
      this.dashboard(gymId).then((d) => d.revenue),
      this.db.select({ total: sql<number>`SUM(${products.price} * ${products.sold})` }).from(products).where(eq(products.gymId, gymId)),
    ]);
    const totalExp = exp.reduce((a, e) => a + e.amount, 0);
    const storeNet = Math.round(Number(store[0]?.total ?? 0) * 0.94);
    const totalIncome = income + storeNet;
    return { month, income: totalIncome, membershipIncome: income, storeIncome: storeNet, expenses: exp, totalExpenses: totalExp, profit: totalIncome - totalExp, revenue };
  }

  async addExpense(gymId: number, input: { label: string; amount: number }) {
    await this.db.insert(expenses).values({ gymId, ...input, month: today().slice(0, 7) });
    return this.accounts(gymId);
  }

  /* ---------- automations ---------- */

  listAutomations(gymId: number) {
    return this.db.select().from(automations).where(eq(automations.gymId, gymId)).orderBy(asc(automations.id));
  }

  async setAutomation(gymId: number, id: number, enabled: boolean) {
    const res = await this.db.update(automations).set({ enabled }).where(and(eq(automations.gymId, gymId), eq(automations.id, id)));
    if (!res[0].affectedRows) throw new NotFoundException('Automation not found');
    return this.listAutomations(gymId);
  }

  /* ---------- store ---------- */

  async listProducts(gymId: number) {
    const rows = await this.db.select().from(products).where(and(eq(products.gymId, gymId), eq(products.active, true))).orderBy(asc(products.id));
    const sales = rows.reduce((a, p) => a + p.price * p.sold, 0);
    const orders = rows.reduce((a, p) => a + p.sold, 0);
    return { sales, orders, commission: 0.06, products: rows };
  }

  async addProduct(gymId: number, input: { name: string; category: string; price: number; stock: number }) {
    const colors = ['#7C5CFF', '#3B82F6', '#F97316', '#10B981', '#EC4899', '#0EA5E9'];
    await this.db.insert(products).values({ gymId, ...input, color: colors[Math.floor(Math.random() * colors.length)] });
    return this.listProducts(gymId);
  }

  searchForCheckin(gymId: number, q: string) {
    return this.db
      .select({ id: members.id, name: members.name, phone: members.phone })
      .from(members)
      .where(and(eq(members.gymId, gymId), or(like(members.name, `%${q}%`), like(members.phone, `%${q}%`))))
      .limit(8);
  }

  private nowTs() {
    const d = new Date();
    return `${today()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
  }
}
