import { daysBetween, today } from './dates.js';

export type MemberStatus = 'Active' | 'Due soon' | 'Overdue' | 'Expired' | 'Frozen';

/**
 * A member's status is worked out from their dates, never stored, so it can't go stale.
 * Overdue = expired in the last 30 days (still worth chasing); Expired = longer ago.
 */
export function memberStatus(m: { expiresAt: string; frozen: boolean }, planPrice: number, now = today()) {
  if (m.frozen) return { status: 'Frozen' as MemberStatus, due: 0, daysLeft: daysBetween(now, m.expiresAt) };
  const daysLeft = daysBetween(now, m.expiresAt);
  if (daysLeft < -30) return { status: 'Expired' as MemberStatus, due: 0, daysLeft };
  if (daysLeft < 0) return { status: 'Overdue' as MemberStatus, due: planPrice, daysLeft };
  if (daysLeft <= 7) return { status: 'Due soon' as MemberStatus, due: planPrice, daysLeft };
  return { status: 'Active' as MemberStatus, due: 0, daysLeft };
}
