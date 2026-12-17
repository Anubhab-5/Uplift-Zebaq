/**
 * Fills the local database with realistic demo data. Safe to re-run: it wipes the tables first.
 * Run with: npm run db:seed
 */
import { sql } from 'drizzle-orm';
import { createDb } from './client.js';
import * as s from './schema.js';
import { addDays, today } from '../common/dates.js';

const url = process.env.DATABASE_URL ?? 'mysql://root@127.0.0.1:3306/uplift';
const { db, pool } = createDb(url);

// Deterministic random numbers so every seed gives the same data.
let seed = 42;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const pick = <T>(arr: readonly T[]) => arr[Math.floor(rnd() * arr.length)];
const between = (a: number, b: number) => Math.floor(a + rnd() * (b - a + 1));

const FIRST_IN = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 'Krishna', 'Ishaan', 'Ananya', 'Diya', 'Aadhya', 'Saanvi', 'Pari', 'Anika', 'Navya', 'Myra', 'Riya', 'Kavya', 'Rohit', 'Neha', 'Karan', 'Pooja', 'Varun', 'Simran', 'Yash', 'Tanvi', 'Nikhil', 'Shreya'];
const LAST_IN = ['Sharma', 'Verma', 'Patel', 'Iyer', 'Nair', 'Khan', 'Gupta', 'Desai', 'Joshi', 'Reddy', 'Mehta', 'Kapoor', 'Singh', 'Rao', 'Malhotra', 'Shah', 'Bose', 'Pillai', 'Chopra', 'Agarwal'];
const FIRST_AE = ['Omar', 'Layla', 'Ahmed', 'Fatima', 'Yousef', 'Mariam', 'Khalid', 'Noor', 'Hassan', 'Sara', 'Ali', 'Aisha', 'James', 'Emily', 'Ravi', 'Priya', 'Daniel', 'Hana', 'Zayed', 'Reem'];
const LAST_AE = ['Haddad', 'Al Mansoori', 'Rahman', 'Khoury', 'Saleh', 'Nasser', 'Farouk', 'Smith', 'Menon', 'Hamdan', 'Aziz', 'Qasim'];
const TRAINERS = ['Vikram', 'Sana', 'Arjun', 'Meera'];
const GOALS = ['Fat loss', 'Muscle gain', 'Strength', 'General fitness', 'Toning'];

async function main() {
  const now = today();
  console.log('Seeding for', now);

  for (const t of ['automations', 'products', 'expenses', 'checkins', 'payments', 'weight_logs', 'members', 'plans', 'otp_codes', 'users', 'gyms']) {
    await db.execute(sql.raw(`DELETE FROM \`${t}\``));
    await db.execute(sql.raw(`ALTER TABLE \`${t}\` AUTO_INCREMENT = 1`));
  }

  // Uplift HQ
  await db.insert(s.users).values({ phone: '+910000000001', name: 'Uplift Admin', role: 'super_admin' });

  const tenantDefs = [
    { name: 'Iron Pulse Fitness', city: 'Mumbai', branch: 'Andheri West', country: 'India', plan: 'Growth', status: 'Active', addons: ['Social', 'Store', 'Pay'], mrr: 12499, owner: 'Rahul Mehta', members: 390, ig: 'ironpulse.fitness' },
    { name: 'Burn Box Studio', city: 'Dubai Marina', branch: 'Marina Walk', country: 'UAE', plan: 'Pro', status: 'Active', addons: ['Social', 'Pay'], mrr: 61500, owner: 'Omar Haddad', members: 300, ig: 'burnbox.dxb' },
    { name: 'Muscle Factory', city: 'Lucknow', branch: 'Gomti Nagar', country: 'India', plan: 'Starter', status: 'Active', addons: [], mrr: 999, owner: 'Imran Siddiqui', members: 132, ig: null },
    { name: 'FitHer Ladies Gym', city: 'Sharjah', branch: 'Al Nahda', country: 'UAE', plan: 'Growth', status: 'Trial', addons: ['Social'], mrr: 30800, owner: 'Layla Ahmed', members: 180, ig: 'fither.shj' },
    { name: 'Anytime Strength', city: 'Pune', branch: 'Baner', country: 'India', plan: 'Growth', status: 'Past due', addons: ['Store'], mrr: 6498, owner: 'Nikhil Patil', members: 240, ig: null },
    { name: 'CrossCore Box', city: 'Bengaluru', branch: 'Indiranagar', country: 'India', plan: 'Pro', status: 'Active', addons: ['Social', 'Store', 'Pay'], mrr: 19998, owner: 'Karthik Rao', members: 320, ig: 'crosscore.blr' },
    { name: 'Desert Athletics', city: 'Abu Dhabi', branch: 'Khalifa City', country: 'UAE', plan: 'Starter', status: 'Active', addons: [], mrr: 4560, owner: 'Faisal Noor', members: 95, ig: null },
    { name: 'Gold Line Gym', city: 'Delhi', branch: 'Rohini', country: 'India', plan: 'Starter', status: 'Suspended', addons: [], mrr: 999, owner: 'Sumit Arora', members: 110, ig: null },
  ] as const;

  for (const [gi, t] of tenantDefs.entries()) {
    const uae = t.country === 'UAE';
    const [{ id: gymId }] = await db
      .insert(s.gyms)
      .values({
        name: t.name,
        city: t.city,
        branch: t.branch,
        country: t.country,
        currency: uae ? 'AED' : 'INR',
        plan: t.plan,
        status: t.status,
        addons: [...t.addons],
        mrr: t.mrr,
        whatsappCredit: t.plan === 'Starter' ? 150 : t.plan === 'Growth' ? 500 : 1200,
        whatsappUsed: gi === 0 ? 382 : between(40, 400),
        instagramHandle: t.ig,
      })
      .$returningId();

    // Owner + staff logins. Demo numbers only.
    const ownerPhone = `+91900000${String(gi + 1).padStart(4, '0')}`;
    await db.insert(s.users).values({ phone: ownerPhone, name: t.owner, role: 'owner', gymId });
    if (gi === 0) await db.insert(s.users).values({ phone: '+919000009001', name: 'Front Desk', role: 'staff', gymId });

    // Plans (prices in the gym's own currency)
    const planDefs = uae
      ? [
          { name: 'Monthly', price: 450, durationDays: 30, durationLabel: '1 month', popular: false },
          { name: 'Quarterly', price: 1200, durationDays: 90, durationLabel: '3 months', popular: true },
          { name: 'Annual', price: 3900, durationDays: 365, durationLabel: '12 months', popular: false },
          { name: 'PT 10 sessions', price: 2200, durationDays: 60, durationLabel: '10 sessions', popular: false },
        ]
      : [
          { name: 'Monthly', price: 1800, durationDays: 30, durationLabel: '1 month', popular: false },
          { name: 'Quarterly', price: 4800, durationDays: 90, durationLabel: '3 months', popular: true },
          { name: 'Half-yearly', price: 8500, durationDays: 180, durationLabel: '6 months', popular: false },
          { name: 'Annual', price: 15000, durationDays: 365, durationLabel: '12 months', popular: false },
          { name: 'PT 12 sessions', price: 9000, durationDays: 60, durationLabel: '12 sessions', popular: false },
        ];
    const planRows = [];
    for (const p of planDefs) {
      const [{ id }] = await db.insert(s.plans).values({ ...p, gymId }).$returningId();
      planRows.push({ ...p, id });
    }

    // Members
    const named =
      gi === 0
        ? [
            { name: 'Aarav Sharma', plan: 'Quarterly', exp: 68, autopay: true, goal: 'Fat loss', trainer: 'Vikram' },
            { name: 'Priya Nair', plan: 'Monthly', exp: 3, autopay: false, goal: 'Strength', trainer: 'Sana' },
            { name: 'Kabir Khan', plan: 'Annual', exp: 21, autopay: true, goal: 'Muscle gain', trainer: 'Vikram' },
            { name: 'Sneha Iyer', plan: 'Monthly', exp: -7, autopay: false, goal: 'General fitness', trainer: 'Sana' },
            { name: 'Rohan Desai', plan: 'PT 12 sessions', exp: 29, autopay: true, goal: 'Fat loss', trainer: 'Arjun' },
            { name: 'Ananya Gupta', plan: 'Quarterly', exp: 7, autopay: false, goal: 'Toning', trainer: 'Sana' },
            { name: 'Mohit Verma', plan: 'Monthly', exp: -45, autopay: false, goal: 'Strength', trainer: 'Arjun' },
            { name: 'Dev Malhotra', plan: 'Monthly', exp: 16, autopay: true, goal: 'Muscle gain', trainer: 'Vikram' },
            { name: 'Meera Joshi', plan: 'Quarterly', exp: -11, autopay: false, goal: 'Fat loss', trainer: 'Arjun' },
          ]
        : [];

    const memberRows: { name: string; phone: string; planId: number; joinedAt: string; expiresAt: string; frozen: boolean; autopay: boolean; trainer: string; goal: string; gymId: number }[] = [];
    const used = new Set<string>();
    const phoneFor = () => {
      let p = '';
      do p = uae ? `+97150${between(1000000, 9999999)}` : `+919${between(100000000, 999999999)}`;
      while (used.has(p));
      used.add(p);
      return p;
    };
    for (const n of named) {
      const plan = planRows.find((p) => p.name === n.plan)!;
      memberRows.push({ gymId, name: n.name, phone: phoneFor(), planId: plan.id, joinedAt: addDays(now, -between(120, 700)), expiresAt: addDays(now, n.exp), frozen: false, autopay: n.autopay, trainer: n.trainer, goal: n.goal });
    }
    memberRows.push({ gymId, name: gi === 0 ? 'Isha Kapoor' : 'Frozen Member', phone: phoneFor(), planId: planRows[planRows.length - 2].id, joinedAt: addDays(now, -480), expiresAt: addDays(now, 240), frozen: true, autopay: true, trainer: 'Sana', goal: 'Post-injury rehab' });

    const toGenerate = t.members - memberRows.length;
    for (let i = 0; i < toGenerate; i++) {
      const plan = pick(planRows.slice(0, 3));
      const r = rnd();
      const exp = r < 0.07 ? -between(31, 120) : r < 0.12 ? -between(1, 30) : r < 0.2 ? between(0, 7) : between(8, plan.durationDays);
      memberRows.push({
        gymId,
        name: `${pick(uae ? FIRST_AE : FIRST_IN)} ${pick(uae ? LAST_AE : LAST_IN)}`,
        phone: phoneFor(),
        planId: plan.id,
        joinedAt: addDays(now, -between(10, 720)),
        expiresAt: addDays(now, exp),
        frozen: false,
        autopay: rnd() < 0.6,
        trainer: pick(TRAINERS),
        goal: pick(GOALS),
      });
    }
    for (let i = 0; i < memberRows.length; i += 200) await db.insert(s.members).values(memberRows.slice(i, i + 200));
    const inserted = await db.select({ id: s.members.id, planId: s.members.planId, expiresAt: s.members.expiresAt, joinedAt: s.members.joinedAt, autopay: s.members.autopay, name: s.members.name }).from(s.members).where(sql`${s.members.gymId} = ${gymId}`);

    // Payments: one per renewal cycle over the last ~7 months
    const payRows: (typeof s.payments.$inferInsert)[] = [];
    for (const m of inserted) {
      const plan = planRows.find((p) => p.id === m.planId)!;
      let start = addDays(m.expiresAt, -plan.durationDays);
      while (start >= addDays(now, -210) && start >= m.joinedAt) {
        if (start <= now) {
          payRows.push({
            gymId,
            memberId: m.id,
            planId: plan.id,
            amount: plan.price,
            method: m.autopay ? 'UPI AutoPay' : pick(['UPI', 'UPI', 'Card', 'Cash'] as const),
            status: 'Paid',
            paidAt: `${start} ${String(between(6, 21)).padStart(2, '0')}:${String(between(0, 59)).padStart(2, '0')}:00`,
          });
        }
        start = addDays(start, -plan.durationDays);
      }
    }
    if (gi === 0) {
      const byName = (n: string) => inserted.find((m) => m.name === n)!;
      payRows.push({ gymId, memberId: byName('Sneha Iyer').id, amount: 1800, method: 'UPI AutoPay', status: 'Failed', paidAt: `${addDays(now, -1)} 06:00:00` });
      payRows.push({ gymId, memberId: byName('Priya Nair').id, amount: 1800, method: 'UPI', status: 'Pending', paidAt: `${addDays(now, -2)} 18:20:00` });
    }
    for (let i = 0; i < payRows.length; i += 300) await db.insert(s.payments).values(payRows.slice(i, i + 300));

    // Check-ins for the last 30 days (active members only)
    const activeIds = inserted.filter((m) => m.expiresAt >= now).map((m) => m.id);
    const ciRows: (typeof s.checkins.$inferInsert)[] = [];
    for (let d = 29; d >= 0; d--) {
      const day = addDays(now, -d);
      const dow = new Date(day + 'T00:00:00').getDay();
      const share = dow === 0 ? 0.18 : dow === 6 ? 0.25 : 0.33;
      for (const id of activeIds) {
        if (rnd() < share) {
          const hour = rnd() < 0.5 ? between(6, 9) : between(17, 21);
          ciRows.push({ gymId, memberId: id, at: `${day} ${String(hour).padStart(2, '0')}:${String(between(0, 59)).padStart(2, '0')}:00` });
        }
      }
    }
    for (let i = 0; i < ciRows.length; i += 500) await db.insert(s.checkins).values(ciRows.slice(i, i + 500));

    // Weight logs for named members
    for (const m of inserted.slice(0, 10)) {
      let w = between(55, 100);
      const dir = rnd() < 0.5 ? -1 : 1;
      for (let k = 5; k >= 0; k--) {
        await db.insert(s.weightLogs).values({ gymId, memberId: m.id, weightKg: Math.round(w * 10) / 10, loggedAt: addDays(now, -k * 30) });
        w += dir * (rnd() * 1.6);
      }
    }

    // Expenses (this month and last)
    const scale = uae ? 0.25 : t.members / 390;
    for (const month of [now.slice(0, 7), addDays(now.slice(0, 8) + '01', -1).slice(0, 7)]) {
      for (const [label, amount] of [['Rent', 120000], ['Salaries', 165000], ['Electricity', 28500], ['Equipment upkeep', 14000], ['Marketing', 9500]] as const) {
        await db.insert(s.expenses).values({ gymId, label, amount: Math.round(amount * scale), month });
      }
    }

    // Store products
    if ((t.addons as readonly string[]).includes('Store')) {
      await db.insert(s.products).values([
        { gymId, name: 'Whey Protein 1kg — Chocolate', category: 'Supplements', price: 2899, stock: 18, sold: 42, color: '#7C5CFF' },
        { gymId, name: 'Creatine Monohydrate 250g', category: 'Supplements', price: 1199, stock: 4, sold: 31, color: '#3B82F6' },
        { gymId, name: `${t.name.split(' ')[0]} Tee — Black`, category: 'Merch', price: 799, stock: 36, sold: 27, color: '#0B0D12' },
        { gymId, name: 'Shaker Bottle 700ml', category: 'Accessories', price: 349, stock: 52, sold: 64, color: '#F97316' },
        { gymId, name: '12-week Fat Loss Diet Plan', category: 'Plans', price: 1499, stock: 999, sold: 19, color: '#10B981' },
      ]);
    }

    // Automations
    await db.insert(s.automations).values([
      { gymId, key: 'renewal', title: 'Renewal reminders', trigger: '7, 3 and 1 day before expiry', channel: 'WhatsApp + Push', tone: 'amber', enabled: true, sentThisMonth: between(100, 320) },
      { gymId, key: 'autocharge', title: 'Auto-charge on due date', trigger: uae ? 'Saved card' : 'UPI AutoPay / saved card', channel: 'WhatsApp', tone: 'green', enabled: true, sentThisMonth: between(60, 190) },
      { gymId, key: 'failed', title: 'Failed payment retry', trigger: 'Retries for 3 days, then alerts you', channel: 'WhatsApp', tone: 'red', enabled: true, sentThisMonth: between(5, 25) },
      { gymId, key: 'welcome', title: 'Welcome new member', trigger: 'When a member is added', channel: 'WhatsApp + Push', tone: 'lime', enabled: true, sentThisMonth: between(5, 30) },
      { gymId, key: 'missyou', title: 'We miss you', trigger: 'No check-in for 7 days', channel: 'WhatsApp', tone: 'violet', enabled: true, sentThisMonth: between(10, 50) },
      { gymId, key: 'winback', title: 'Win back expired', trigger: 'Day 3, 15 and 30 after expiry', channel: 'WhatsApp', tone: 'blue', enabled: true, sentThisMonth: between(10, 40) },
      { gymId, key: 'birthday', title: 'Birthday wishes + offer', trigger: 'On member birthday', channel: 'WhatsApp', tone: 'violet', enabled: false, sentThisMonth: 0 },
      { gymId, key: 'summary', title: 'Nightly owner summary', trigger: 'Every day at 9:00 PM', channel: 'WhatsApp', tone: 'lime', enabled: true, sentThisMonth: Number(now.slice(8, 10)) },
    ]);

    console.log(`  ${t.name}: ${inserted.length} members, ${payRows.length} payments, ${ciRows.length} check-ins`);
  }

  console.log('Done. Demo logins (OTP is shown in dev):');
  console.log('  Super admin  +910000000001');
  console.log('  Gym owner    +919000000001  (Iron Pulse Fitness)');
  console.log('  Front desk   +919000009001  (Iron Pulse Fitness)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
