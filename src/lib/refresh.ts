import type { DeliveryStatus } from './types';

/** How often a page with unsettled deliveries asks the server for fresh data. */
export const REFRESH_MS = 5000;

/** Only deliveries that are still pending can change on their own. */
export function hasPending(statuses: DeliveryStatus[]): boolean {
  return statuses.includes('pending');
}

/** A hidden tab has nobody watching, so it does not poll. */
export function shouldPoll(active: boolean, hidden: boolean): boolean {
  return active && !hidden;
}
