import { describe, expect, it } from 'vitest';
import { hasPending, REFRESH_MS, shouldPoll } from './refresh';

describe('hasPending', () => {
  it('is true when any delivery is still pending', () => {
    expect(hasPending(['delivered', 'pending', 'failed'])).toBe(true);
  });

  it('is false once everything has settled', () => {
    expect(hasPending(['delivered', 'failed'])).toBe(false);
  });

  it('is false for an empty list', () => {
    expect(hasPending([])).toBe(false);
  });
});

describe('REFRESH_MS', () => {
  it('is not so short that it hammers the API', () => {
    expect(REFRESH_MS).toBeGreaterThanOrEqual(3000);
  });
});

describe('shouldPoll', () => {
  it('polls only when active and visible', () => {
    expect(shouldPoll(true, false)).toBe(true);
    expect(shouldPoll(true, true)).toBe(false);
    expect(shouldPoll(false, false)).toBe(false);
  });
});
