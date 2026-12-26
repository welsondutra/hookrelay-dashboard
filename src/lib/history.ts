import { formatDateTime, formatMs } from './format';
import type { DeliveryAttempt } from './types';

export interface AttemptRow {
  id: string;
  number: number;
  succeeded: boolean;
  response: string;
  error: string;
  duration: string;
  at: string;
}

/** One row per request made for a delivery, in the order the API lists them (oldest first). */
export function toAttemptRows(attempts: DeliveryAttempt[]): AttemptRow[] {
  return attempts.map((attempt) => ({
    id: attempt.id,
    number: attempt.attemptNumber,
    succeeded: attempt.succeeded,
    response: attempt.statusCode !== null ? String(attempt.statusCode) : attempt.error ? 'no response' : '–',
    error: attempt.error ?? '',
    duration: formatMs(attempt.durationMs),
    at: formatDateTime(attempt.createdAt),
  }));
}
