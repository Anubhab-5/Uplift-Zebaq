import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, desc, eq, gte, sql } from 'drizzle-orm';
import { DB } from '../db/db.module.js';
import type { Db } from '../db/client.js';
import { automations, checkins, gyms, members, payments, products, users } from '../db/schema.js';
import { addDays, monthStart, today } from '../common/dates.js';

type Gym = typeof gyms.$inferSelect;

/** Uplift HQ view across every tenant. Only super admins reach this. */
@Injectable()
export class SuperService {
  constructor(@Inject(DB) private readonly db: Db) {}

  /** Health 0–1 from: share of members still valid, check-ins per member this week, and billing status. */
  private health(g: Gym, valid: number, total: number, weekCheckins: number) {
    if (g.status === 'Suspended') return 0.1;
    const retention = total ? valid / total : 0;
    const usage = valid ? Math.min(1, weekCheckins / (valid * 2)) : 0;
    const billing = g.status === 'Past due' ? 0.3 : g.status === 'Trial' ? 0.7 : 1;
    return Math.round((retention * 0.4 + usage * 0.35 + billing * 0.25) * 100) / 100;
  }

  async listGyms() {
    const now = today();
    const [all, mem, ci, owners] = await Promise.all([
      this.db.select().from(gyms).orderBy(desc(gyms.mrr)),
      this.db
        .select({ gymId: members.gymId, total: sql<number>`COUNT(*)`, valid: sql<number>`SUM(${members.expiresAt} >= ${now})` })
        .from(members)
        .groupBy(members.gymId),
      this.db
        .select({ gymId: checkins.gymId, n: sql<number>`COUNT(*)` })
        .from(checkins)
        .where(gte(checkins.at, `${addDays(now, -6)} 00:00:00`))
        .groupBy(checkins.gymId),
      this.db.select({ gymId: users.gymId, name: users.name, phone: users.phone }).from(users).where(eq(users.role, 'owner')),
    ]);
    const mm = new Map(mem.map((m) => [m.gymId, m]));
    const cm = new Map(ci.map((c) => [c.gymId, Number(c.n)]));
    const om = new Map(owners.map((o) => [o.gymId, o]));
    return all.map((g) => {
      const m = mm.get(g.id);
      const total = Number(m?.total ?? 0);
      const valid = Number(m?.valid ?? 0);
      return {
        ...g,
        owner: om.get(g.id)?.name ?? '',
        ownerPhone: om.get(g.id)?.phone ?? '',
        members: valid,
        totalMembers: total,
        health: this.health(g, valid, total, cm.get(g.id) ?? 0),
        joined: String(g.createdAt).slice(0, 7),
      };
    });
  }

  async overview() {
    const list = await this.listGyms();
    const paying = list.filter((g) => g.status === 'Active' || g.status === 'Past due');
    const mrr = paying.reduce((a, g) => a + g.mrr, 0);
    const [gmv] = await this.db.select({ total: sql<number>`SUM(${products.price} * ${products.sold})` }).from(products);
    const [msgs] = await this.db.select({ n: sql<number>`SUM(${automations.sentThisMonth})` }).from(automations);
    const [collected] = await this.db
      .select({ total: sql<number>`SUM(${payments.amount})` })
      .from(payments)
      .where(and(eq(payments.status, 'Paid'), gte(payments.paidAt, `${monthStart(0)} 00:00:00`)));

    const market = (c: 'India' | 'UAE') => {
      const gs = list.filter((g) => g.country === c);
      return { country: c, gyms: gs.length, mrr: gs.filter((g) => g.status !== 'Trial' && g.status !== 'Suspended').reduce((a, g) => a + g.mrr, 0) };
    };
    const planMix = (['Starter', 'Growth', 'Pro'] as const).map((p) => ({ plan: p, gyms: list.filter((g) => g.plan === p).length }));

    return {
      mrr,
      arr: mrr * 12,
      arpa: paying.length ? Math.round(mrr / paying.length) : 0,
      gyms: list.length,
      trials: list.filter((g) => g.status === 'Trial').length,
      pastDue: list.filter((g) => g.status === 'Past due').length,
      suspended: list.filter((g) => g.status === 'Suspended').length,
      membersManaged: list.reduce((a, g) => a + g.members, 0),
      storeGmv: Number(gmv?.total ?? 0),
      whatsappMessages: Number(msgs?.n ?? 0),
      duesCollectedThisMonth: Number(collected?.total ?? 0),
      markets: [market('India'), market('UAE')],
      planMix,
      topGyms: list.slice(0, 3),
      atRisk: list.filter((g) => g.health < 0.5).slice(0, 5),
    };
  }

  async gym(id: number) {
    const list = await this.listGyms();
    const g = list.find((x) => x.id === id);
    if (!g) throw new NotFoundException('Gym not found');
    const now = today();
    const [ci, wa, dues] = await Promise.all([
      this.db.select({ n: sql<number>`COUNT(*)` }).from(checkins).where(and(eq(checkins.gymId, id), gte(checkins.at, `${monthStart(0)} 00:00:00`))),
      this.db.select({ n: sql<number>`SUM(${automations.sentThisMonth})` }).from(automations).where(eq(automations.gymId, id)),
      this.db
        .select({ total: sql<number>`SUM(${payments.amount})` })
        .from(payments)
        .where(and(eq(payments.gymId, id), eq(payments.status, 'Paid'), gte(payments.paidAt, `${monthStart(0)} 00:00:00`))),
    ]);
    const limit = g.plan === 'Starter' ? 150 : g.plan === 'Growth' ? 600 : 0;
    return {
      ...g,
      memberLimit: limit,
      usage: {
        checkinsThisMonth: Number(ci[0]?.n ?? 0),
        whatsappThisMonth: Number(wa[0]?.n ?? 0),
        duesCollected: Number(dues[0]?.total ?? 0),
        asOf: now,
      },
    };
  }

  async setStatus(id: number, status: Gym['status']) {
    const res = await this.db.update(gyms).set({ status }).where(eq(gyms.id, id));
    if (!res[0].affectedRows) throw new NotFoundException('Gym not found');
    return this.gym(id);
  }
}
