import { BadRequestException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHash, randomInt, timingSafeEqual } from 'node:crypto';
import { and, desc, eq, gt, isNull } from 'drizzle-orm';
import { DB } from '../db/db.module.js';
import type { Db } from '../db/client.js';
import { automations, gyms, otpCodes, plans, users } from '../db/schema.js';
import { TokenService } from './token.service.js';

const hash = (code: string) => createHash('sha256').update(code).digest('hex');
const OTP_TTL_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 5;

@Injectable()
export class AuthService {
  constructor(
    @Inject(DB) private readonly db: Db,
    private readonly tokens: TokenService,
    private readonly config: ConfigService,
  ) {}

  async requestOtp(phone: string) {
    // Rate limit: one code per 30 seconds per phone.
    const [last] = await this.db.select().from(otpCodes).where(eq(otpCodes.phone, phone)).orderBy(desc(otpCodes.id)).limit(1);
    if (last && new Date(last.expiresAt).getTime() - OTP_TTL_MS > Date.now() - 30_000) {
      throw new BadRequestException('Please wait 30 seconds before asking for a new code');
    }
    const code = String(randomInt(100000, 1000000));
    await this.db.insert(otpCodes).values({ phone, codeHash: hash(code), expiresAt: new Date(Date.now() + OTP_TTL_MS) });

    // TODO: send `code` with a WhatsApp authentication template once Meta is connected.
    const showInDev = this.config.get<string>('DEV_SHOW_OTP') === 'true';
    return { sent: true, channel: 'whatsapp', ...(showInDev ? { devCode: code } : {}) };
  }

  async verifyOtp(phone: string, code: string) {
    const [otp] = await this.db
      .select()
      .from(otpCodes)
      .where(and(eq(otpCodes.phone, phone), isNull(otpCodes.usedAt), gt(otpCodes.expiresAt, new Date())))
      .orderBy(desc(otpCodes.id))
      .limit(1);
    if (!otp || otp.attempts >= MAX_ATTEMPTS) throw new UnauthorizedException('Code expired. Ask for a new one.');

    const ok = timingSafeEqual(Buffer.from(otp.codeHash), Buffer.from(hash(code)));
    if (!ok) {
      await this.db.update(otpCodes).set({ attempts: otp.attempts + 1 }).where(eq(otpCodes.id, otp.id));
      throw new UnauthorizedException('Wrong code');
    }
    await this.db.update(otpCodes).set({ usedAt: new Date() }).where(eq(otpCodes.id, otp.id));

    let [user] = await this.db.select().from(users).where(eq(users.phone, phone)).limit(1);
    let isNew = false;
    if (!user) {
      // New number: becomes a gym owner who still has to create their gym.
      const [{ id }] = await this.db.insert(users).values({ phone, role: 'owner' }).$returningId();
      [user] = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
      isNew = true;
    }
    return { token: await this.tokens.sign(user.id), user: await this.profile(user.id), isNew };
  }

  async profile(userId: number) {
    const [u] = await this.db.select().from(users).where(eq(users.id, userId)).limit(1);
    if (!u) throw new UnauthorizedException();
    const gym = u.gymId ? (await this.db.select().from(gyms).where(eq(gyms.id, u.gymId)).limit(1))[0] ?? null : null;
    return { id: u.id, name: u.name, phone: u.phone, role: u.role, gym, needsGym: u.role === 'owner' && !u.gymId };
  }

  /** Self-serve onboarding: a new owner creates their gym with starter plans and automations. */
  async createGym(userId: number, input: { gymName: string; ownerName: string; city: string; country: 'India' | 'UAE' }) {
    const [u] = await this.db.select().from(users).where(eq(users.id, userId)).limit(1);
    if (!u || u.role !== 'owner') throw new BadRequestException('Only gym owners can create a gym');
    if (u.gymId) throw new BadRequestException('You already have a gym');
    const uae = input.country === 'UAE';

    await this.db.transaction(async (tx) => {
      const [{ id: gymId }] = await tx
        .insert(gyms)
        .values({ name: input.gymName, city: input.city, country: input.country, currency: uae ? 'AED' : 'INR', plan: 'Starter', status: 'Trial', addons: [], mrr: 0 })
        .$returningId();
      await tx.update(users).set({ gymId, name: input.ownerName }).where(eq(users.id, userId));
      await tx.insert(plans).values(
        uae
          ? [
              { gymId, name: 'Monthly', price: 450, durationDays: 30, durationLabel: '1 month' },
              { gymId, name: 'Quarterly', price: 1200, durationDays: 90, durationLabel: '3 months', popular: true },
              { gymId, name: 'Annual', price: 3900, durationDays: 365, durationLabel: '12 months' },
            ]
          : [
              { gymId, name: 'Monthly', price: 1500, durationDays: 30, durationLabel: '1 month' },
              { gymId, name: 'Quarterly', price: 4000, durationDays: 90, durationLabel: '3 months', popular: true },
              { gymId, name: 'Annual', price: 12000, durationDays: 365, durationLabel: '12 months' },
            ],
      );
      await tx.insert(automations).values([
        { gymId, key: 'renewal', title: 'Renewal reminders', trigger: '7, 3 and 1 day before expiry', channel: 'WhatsApp + Push', tone: 'amber' },
        { gymId, key: 'autocharge', title: 'Auto-charge on due date', trigger: uae ? 'Saved card' : 'UPI AutoPay / saved card', channel: 'WhatsApp', tone: 'green' },
        { gymId, key: 'welcome', title: 'Welcome new member', trigger: 'When a member is added', channel: 'WhatsApp + Push', tone: 'lime' },
        { gymId, key: 'missyou', title: 'We miss you', trigger: 'No check-in for 7 days', channel: 'WhatsApp', tone: 'violet' },
        { gymId, key: 'summary', title: 'Nightly owner summary', trigger: 'Every day at 9:00 PM', channel: 'WhatsApp', tone: 'lime' },
      ]);
    });
    return this.profile(userId);
  }
}
