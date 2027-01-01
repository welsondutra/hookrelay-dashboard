import { describe, expect, it } from 'vitest';
import { successRate, summarize } from './overview';
import type { Delivery, Endpoint } from './types';

function delivery(id: string, endpointId: string, status: Delivery['status']): Delivery {
  return {
    id, eventId: 'e', endpointId, status, attempts: 1, nextAttemptAt: null, lastStatusCode: null,
    lastError: null, deliveredAt: null, createdAt: '2026-11-18T10:00:00Z', updatedAt: '2026-11-18T10:00:00Z',
  };
}

function endpoint(id: string, url: string): Endpoint {
  return { id, url, description: null, enabled: true, consecutiveFailures: 0, disabledReason: null, createdAt: '', updatedAt: '' };
}

describe('successRate', () => {
  it('ignores pending deliveries because they have no outcome yet', () => {
    expect(successRate(3, 1)).toBe(75);
    expect(successRate(1, 2)).toBe(33.3);
  });

  it('is null when nothing has settled', () => {
    expect(successRate(0, 0)).toBeNull();
  });
});

describe('summarize', () => {
  const endpoints = [endpoint('a', 'https://api.example.com/orders'), endpoint('b', 'https://billing.example.com/hook')];
  const deliveries = [
    delivery('1', 'a', 'delivered'), delivery('2', 'a', 'delivered'), delivery('3', 'a', 'pending'),
    delivery('4', 'b', 'failed'), delivery('5', 'b', 'failed'), delivery('6', 'b', 'delivered'),
  ];

  it('counts every status and the parts add up to the total', () => {
    const summary = summarize(deliveries, endpoints);
    expect(summary).toMatchObject({ total: 6, delivered: 3, pending: 1, failed: 2 });
    expect(summary.delivered + summary.pending + summary.failed).toBe(summary.total);
    expect(summary.successRate).toBe(60);
  });

  it('puts the endpoint with the most failures first', () => {
    const [first, second] = summarize(deliveries, endpoints).endpoints;
    expect(first).toMatchObject({ label: 'billing.example.com/hook', total: 3, failed: 2, successRate: 33.3 });
    expect(second).toMatchObject({ label: 'api.example.com/orders', failed: 0, successRate: 100 });
  });

  it('handles an account with no deliveries', () => {
    const summary = summarize([], endpoints);
    expect(summary.total).toBe(0);
    expect(summary.successRate).toBeNull();
    expect(summary.endpoints.every((e) => e.successRate === null)).toBe(true);
  });
});
