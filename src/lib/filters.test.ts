import { describe, expect, it } from 'vitest';
import { deliveriesHref, parseEndpointId } from './filters';

const ID = '553785e8-82e2-4bce-9683-876dc66b107b';

describe('parseEndpointId', () => {
  it('accepts a UUID', () => {
    expect(parseEndpointId(ID)).toBe(ID);
  });

  it('ignores values that are not UUIDs', () => {
    expect(parseEndpointId('nope')).toBeUndefined();
    expect(parseEndpointId('')).toBeUndefined();
    expect(parseEndpointId(undefined)).toBeUndefined();
  });
});

describe('deliveriesHref', () => {
  it('has no query string without filters', () => {
    expect(deliveriesHref({})).toBe('/deliveries');
  });

  it('keeps the status and the endpoint together', () => {
    expect(deliveriesHref({ status: 'failed', endpointId: ID })).toBe(`/deliveries?status=failed&endpointId=${ID}`);
  });

  it('works with only one of them', () => {
    expect(deliveriesHref({ status: 'pending' })).toBe('/deliveries?status=pending');
    expect(deliveriesHref({ endpointId: ID })).toBe(`/deliveries?endpointId=${ID}`);
  });
});
