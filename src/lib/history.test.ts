import { describe, expect, it } from 'vitest';
import { toAttemptRows } from './history';
import type { DeliveryAttempt } from './types';

function attempt(overrides: Partial<DeliveryAttempt> = {}): DeliveryAttempt {
  return {
    id: 'a1',
    deliveryId: 'd1',
    attemptNumber: 1,
    succeeded: false,
    statusCode: 500,
    error: 'Endpoint answered with HTTP 500',
    durationMs: 120,
    createdAt: '2026-11-18T12:00:30Z',
    ...overrides,
  };
}

describe('toAttemptRows', () => {
  it('keeps the order of the attempts', () => {
    const rows = toAttemptRows([attempt({ id: 'a1', attemptNumber: 1 }), attempt({ id: 'a2', attemptNumber: 2 })]);
    expect(rows.map((row) => row.number)).toEqual([1, 2]);
  });

  it('formats the response, duration and time', () => {
    expect(toAttemptRows([attempt()])[0]).toMatchObject({ response: '500', duration: '120 ms', at: '2026-11-18 12:00' });
  });

  it('says there was no response when the request failed before one came', () => {
    const [row] = toAttemptRows([attempt({ statusCode: null, error: 'timeout', durationMs: 10000 })]);
    expect(row).toMatchObject({ response: 'no response', error: 'timeout', duration: '10.0 s' });
  });

  it('marks a successful attempt without an error', () => {
    const [row] = toAttemptRows([attempt({ succeeded: true, statusCode: 200, error: null })]);
    expect(row).toMatchObject({ succeeded: true, response: '200', error: '' });
  });
});
