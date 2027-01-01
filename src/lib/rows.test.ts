import { describe, expect, it } from 'vitest';
import { endpointLabels, parseStatus, toDeliveryRow } from './rows';
import type { Delivery, Endpoint } from './types';

const now = new Date('2026-11-18T12:00:00Z');

function delivery(overrides: Partial<Delivery> = {}): Delivery {
  return {
    id: '553785e8-82e2-4bce-9683-876dc66b107b',
    eventId: 'event-1',
    endpointId: 'endpoint-1',
    status: 'pending',
    attempts: 1,
    nextAttemptAt: '2026-11-18T12:05:00Z',
    lastStatusCode: 500,
    lastError: 'Endpoint answered with HTTP 500',
    deliveredAt: null,
    createdAt: '2026-11-18T11:55:00Z',
    updatedAt: '2026-11-18T11:56:00Z',
    ...overrides,
  };
}

const labels = endpointLabels([
  { id: 'endpoint-1', url: 'https://api.example.com/hooks', description: null, enabled: true, consecutiveFailures: 0, disabledReason: null, createdAt: '', updatedAt: '' } satisfies Endpoint,
]);

describe('toDeliveryRow', () => {
  it('shows when a pending delivery will be retried', () => {
    const row = toDeliveryRow(delivery(), labels, now);
    expect(row).toMatchObject({ shortId: '553785e8', endpoint: 'api.example.com/hooks', response: '500', next: 'in 5 min', created: '5 min ago' });
  });

  it('shows the delivery time once delivered', () => {
    const row = toDeliveryRow(delivery({ status: 'delivered', deliveredAt: '2026-11-18T11:58:00Z', lastStatusCode: 200 }), labels, now);
    expect(row.next).toBe('2026-11-18 11:58');
  });

  it('prints a dash when a failed delivery has nothing to wait for', () => {
    expect(toDeliveryRow(delivery({ status: 'failed', nextAttemptAt: null }), labels, now).next).toBe('–');
  });

  it('says so when the endpoint did not answer at all', () => {
    expect(toDeliveryRow(delivery({ lastStatusCode: null, lastError: 'fetch failed' }), labels, now).response).toBe('no response');
    expect(toDeliveryRow(delivery({ lastStatusCode: null, lastError: null }), labels, now).response).toBe('–');
  });

  it('offers redelivery only for failed deliveries', () => {
    expect(toDeliveryRow(delivery({ status: 'failed', nextAttemptAt: null }), labels, now).canRedeliver).toBe(true);
    expect(toDeliveryRow(delivery({ status: 'pending' }), labels, now).canRedeliver).toBe(false);
    expect(toDeliveryRow(delivery({ status: 'delivered' }), labels, now).canRedeliver).toBe(false);
  });

  it('labels deliveries whose endpoint was deleted', () => {
    expect(toDeliveryRow(delivery({ endpointId: 'gone' }), labels, now).endpoint).toBe('Deleted endpoint');
  });
});

describe('parseStatus', () => {
  it('accepts known statuses only', () => {
    expect(parseStatus('failed')).toBe('failed');
    expect(parseStatus('nope')).toBeUndefined();
    expect(parseStatus(undefined)).toBeUndefined();
  });
});
