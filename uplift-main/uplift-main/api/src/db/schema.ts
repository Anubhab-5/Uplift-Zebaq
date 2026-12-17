import {
  boolean,
  customType,
  date,
  datetime,
  decimal,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  timestamp,
  uniqueIndex,
  varchar,
} from 'drizzle-orm/mysql-core';

/*
 * Multi-tenant rule: every gym-owned table has a gym_id column, and every
 * query from a gym user is filtered by the gym_id taken from their login token.
 */

/**
 * A JSON list column. MariaDB stores JSON as LONGTEXT and hands back a string,
 * so parse it here; works the same on MySQL 8.
 */
const jsonList = customType<{ data: string[]; driverData: string | string[] }>({
  dataType: () => 'json',
  toDriver: (v) => JSON.stringify(v),
  fromDriver: (v) => (typeof v === 'string' ? (JSON.parse(v) as string[]) : v),
});

export const gyms = mysqlTable('gyms', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 120 }).notNull(),
  city: varchar('city', { length: 80 }).notNull(),
  branch: varchar('branch', { length: 80 }).notNull().default(''),
  country: mysqlEnum('country', ['India', 'UAE']).notNull().default('India'),
  currency: mysqlEnum('currency', ['INR', 'AED']).notNull().default('INR'),
  plan: mysqlEnum('plan', ['Starter', 'Growth', 'Pro']).notNull().default('Starter'),
  status: mysqlEnum('status', ['Active', 'Trial', 'Past due', 'Suspended']).notNull().default('Trial'),
  addons: jsonList('addons').notNull(),
  mrr: int('mrr').notNull().default(0), // what Uplift bills this gym per month, in INR equivalent
  whatsappCredit: int('whatsapp_credit').notNull().default(150),
  whatsappUsed: int('whatsapp_used').notNull().default(0),
  instagramHandle: varchar('instagram_handle', { length: 80 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const users = mysqlTable(
  'users',
  {
    id: int('id').autoincrement().primaryKey(),
    phone: varchar('phone', { length: 20 }).notNull(),
    name: varchar('name', { length: 120 }).notNull().default(''),
    email: varchar('email', { length: 160 }),
    role: mysqlEnum('role', ['super_admin', 'owner', 'staff', 'member']).notNull(),
    gymId: int('gym_id'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (t) => [uniqueIndex('users_phone_unique').on(t.phone)],
);

export const otpCodes = mysqlTable(
  'otp_codes',
  {
    id: int('id').autoincrement().primaryKey(),
    phone: varchar('phone', { length: 20 }).notNull(),
    codeHash: varchar('code_hash', { length: 64 }).notNull(),
    attempts: int('attempts').notNull().default(0),
    expiresAt: datetime('expires_at').notNull(),
    usedAt: datetime('used_at'),
  },
  (t) => [index('otp_phone_idx').on(t.phone)],
);

export const plans = mysqlTable(
  'plans',
  {
    id: int('id').autoincrement().primaryKey(),
    gymId: int('gym_id').notNull(),
    name: varchar('name', { length: 80 }).notNull(),
    price: int('price').notNull(),
    durationDays: int('duration_days').notNull(),
    durationLabel: varchar('duration_label', { length: 40 }).notNull(),
    popular: boolean('popular').notNull().default(false),
    active: boolean('active').notNull().default(true),
  },
  (t) => [index('plans_gym_idx').on(t.gymId)],
);

export const members = mysqlTable(
  'members',
  {
    id: int('id').autoincrement().primaryKey(),
    gymId: int('gym_id').notNull(),
    name: varchar('name', { length: 120 }).notNull(),
    phone: varchar('phone', { length: 20 }).notNull(),
    planId: int('plan_id').notNull(),
    joinedAt: date('joined_at', { mode: 'string' }).notNull(),
    expiresAt: date('expires_at', { mode: 'string' }).notNull(),
    frozen: boolean('frozen').notNull().default(false),
    autopay: boolean('autopay').notNull().default(false),
    trainer: varchar('trainer', { length: 80 }).notNull().default(''),
    goal: varchar('goal', { length: 80 }).notNull().default(''),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (t) => [index('members_gym_idx').on(t.gymId), uniqueIndex('members_gym_phone_unique').on(t.gymId, t.phone)],
);

export const weightLogs = mysqlTable(
  'weight_logs',
  {
    id: int('id').autoincrement().primaryKey(),
    gymId: int('gym_id').notNull(),
    memberId: int('member_id').notNull(),
    weightKg: decimal('weight_kg', { precision: 5, scale: 1, mode: 'number' }).notNull(),
    loggedAt: date('logged_at', { mode: 'string' }).notNull(),
  },
  (t) => [index('weights_member_idx').on(t.memberId)],
);

export const payments = mysqlTable(
  'payments',
  {
    id: int('id').autoincrement().primaryKey(),
    gymId: int('gym_id').notNull(),
    memberId: int('member_id').notNull(),
    planId: int('plan_id'),
    amount: int('amount').notNull(),
    method: mysqlEnum('method', ['UPI AutoPay', 'UPI', 'Card', 'Cash']).notNull(),
    status: mysqlEnum('status', ['Paid', 'Failed', 'Pending']).notNull(),
    paidAt: datetime('paid_at', { mode: 'string' }).notNull(),
    note: varchar('note', { length: 200 }),
  },
  (t) => [index('payments_gym_idx').on(t.gymId, t.paidAt), index('payments_member_idx').on(t.memberId)],
);

export const checkins = mysqlTable(
  'checkins',
  {
    id: int('id').autoincrement().primaryKey(),
    gymId: int('gym_id').notNull(),
    memberId: int('member_id').notNull(),
    at: datetime('at', { mode: 'string' }).notNull(),
  },
  (t) => [index('checkins_gym_idx').on(t.gymId, t.at), index('checkins_member_idx').on(t.memberId)],
);

export const expenses = mysqlTable(
  'expenses',
  {
    id: int('id').autoincrement().primaryKey(),
    gymId: int('gym_id').notNull(),
    label: varchar('label', { length: 80 }).notNull(),
    amount: int('amount').notNull(),
    month: varchar('month', { length: 7 }).notNull(), // YYYY-MM
  },
  (t) => [index('expenses_gym_idx').on(t.gymId, t.month)],
);

export const products = mysqlTable(
  'products',
  {
    id: int('id').autoincrement().primaryKey(),
    gymId: int('gym_id').notNull(),
    name: varchar('name', { length: 120 }).notNull(),
    category: varchar('category', { length: 40 }).notNull(),
    price: int('price').notNull(),
    stock: int('stock').notNull().default(0),
    sold: int('sold').notNull().default(0),
    color: varchar('color', { length: 9 }).notNull().default('#7C5CFF'),
    active: boolean('active').notNull().default(true),
  },
  (t) => [index('products_gym_idx').on(t.gymId)],
);

export const automations = mysqlTable(
  'automations',
  {
    id: int('id').autoincrement().primaryKey(),
    gymId: int('gym_id').notNull(),
    key: varchar('key', { length: 40 }).notNull(),
    title: varchar('title', { length: 80 }).notNull(),
    trigger: varchar('trigger_text', { length: 120 }).notNull(),
    channel: varchar('channel', { length: 30 }).notNull(),
    tone: varchar('tone', { length: 12 }).notNull(),
    enabled: boolean('enabled').notNull().default(true),
    sentThisMonth: int('sent_this_month').notNull().default(0),
  },
  (t) => [uniqueIndex('automations_gym_key_unique').on(t.gymId, t.key)],
);
