import { CanActivate, ExecutionContext, ForbiddenException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { eq } from 'drizzle-orm';
import { DB } from '../db/db.module.js';
import type { Db } from '../db/client.js';
import { gyms, users } from '../db/schema.js';
import { TokenService } from './token.service.js';
import { IS_PUBLIC, ROLES } from './decorators.js';
import type { AuthUser, Role } from './auth.types.js';

/**
 * Global guard: every route needs a valid token unless marked @Public().
 * It also works out which gym the request acts on and blocks suspended gyms.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly tokens: TokenService,
    @Inject(DB) private readonly db: Db,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const targets = [ctx.getHandler(), ctx.getClass()];
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, targets)) return true;

    const req = ctx.switchToHttp().getRequest();
    const header: string = req.headers['authorization'] ?? '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    const userId = token ? await this.tokens.verify(token) : null;
    if (!userId) throw new UnauthorizedException('Please sign in again');

    const [user] = await this.db
      .select({ id: users.id, phone: users.phone, name: users.name, role: users.role, gymId: users.gymId })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    if (!user) throw new UnauthorizedException('Please sign in again');
    req.user = user as AuthUser;

    const allowed = this.reflector.getAllAndOverride<Role[] | undefined>(ROLES, targets);
    if (allowed && !allowed.includes(user.role)) throw new ForbiddenException('You do not have access to this');

    // Resolve the gym this request acts on.
    if (user.role === 'super_admin') {
      const asGym = Number(req.headers['x-gym-id']);
      req.gymId = Number.isInteger(asGym) && asGym > 0 ? asGym : null;
    } else {
      req.gymId = user.gymId;
    }

    if (allowed?.some((r) => r === 'owner' || r === 'staff') && user.role !== 'super_admin' && req.gymId) {
      const [gym] = await this.db.select({ status: gyms.status }).from(gyms).where(eq(gyms.id, req.gymId)).limit(1);
      if (gym?.status === 'Suspended') throw new ForbiddenException('This gym account is suspended. Contact Uplift support.');
    }
    return true;
  }
}
