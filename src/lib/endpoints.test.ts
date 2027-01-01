import { describe, expect, it } from 'vitest';
import { describeEndpointState, toEndpointRow } from './endpoints';
import type { Endpoint } from './types';

const ENDPOINT: Endpoint = {
  id: 'endpoint-1',
  url: 'https://api.example.com/hooks',
  description: 'Orders',
  enabled: true,
  consecutiveFailures: 0,
  disabledReason: null,
  createdAt: '2026-11-18T10:00:00.000Z',
  updatedAt: '2026-11-18T10:00:00.000Z',
};

describe('describeEndpointState', () => {
  it('is enabled without a detail when nothing failed', () => {
    expect(describeEndpointState(ENDPOINT)).toEqual({ kind: 'active', label: 'Enabled', detail: null });
  });

  it('counts the failures in a row of an enabled endpoint', () => {
    expect(describeEndpointState({ ...ENDPOINT, consecutiveFailures: 1 }).detail).toBe('1 failure in a row');
    expect(describeEndpointState({ ...ENDPOINT, consecutiveFailures: 4 }).detail).toBe('4 failures in a row');
  });

  it('is paused when it was switched off by hand', () => {
    expect(describeEndpointState({ ...ENDPOINT, enabled: false })).toEqual({ kind: 'paused', label: 'Paused', detail: null });
  });

  it('is disabled, with the reason, when hookrelay switched it off', () => {
    const state = describeEndpointState({ ...ENDPOINT, enabled: false, consecutiveFailures: 5, disabledReason: 'Disabled automatically after 5 failed attempts in a row' });
    expect(state).toEqual({ kind: 'disabled', label: 'Disabled', detail: 'Disabled automatically after 5 failed attempts in a row' });
  });
});

describe('toEndpointRow', () => {
  it('formats the creation time and keeps the state', () => {
    const row = toEndpointRow(ENDPOINT, new Date('2026-11-18T12:00:00.000Z'));
    expect(row).toMatchObject({ id: 'endpoint-1', url: 'https://api.example.com/hooks', description: 'Orders', enabled: true, created: '2 h ago' });
    expect(row.state.kind).toBe('active');
  });
});
