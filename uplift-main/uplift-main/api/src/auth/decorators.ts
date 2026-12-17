import { BadRequestException, createParamDecorator, SetMetadata, type ExecutionContext } from '@nestjs/common';
import type { AuthUser, Role } from './auth.types.js';

export const IS_PUBLIC = 'uplift:public';
export const ROLES = 'uplift:roles';

/** Route needs no login. */
export const Public = () => SetMetadata(IS_PUBLIC, true);

/** Only these roles may call the route (checked after login). */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES, roles);

export const CurrentUser = createParamDecorator((_: unknown, ctx: ExecutionContext): AuthUser => ctx.switchToHttp().getRequest().user);

/**
 * The gym a request acts on. Owners and staff always get their own gym from the token.
 * A super admin may act as any gym by sending the `x-gym-id` header ("Open as gym").
 */
export const GymId = createParamDecorator((_: unknown, ctx: ExecutionContext): number => {
  const gymId = ctx.switchToHttp().getRequest().gymId;
  if (!gymId) throw new BadRequestException('No gym selected');
  return gymId;
});
