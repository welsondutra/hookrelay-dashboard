import { afterEach, describe, expect, it, vi } from 'vitest';
import { getDeliveries, getDelivery, getDeliveryAttempts, getEvent, request } from './api';

function mockFetch(response: Partial<Response> | Error) {
  const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async () => {
    if (response instanceof Error) throw response;
    return response as Response;
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => vi.unstubAllGlobals());

describe('request', () => {
  it('returns the parsed body on success', async () => {
    mockFetch({ ok: true, status: 200, json: async () => ({ hello: 'world' }) });
    expect(await request('/health')).toEqual({ ok: true, data: { hello: 'world' } });
  });

  it('turns a non-2xx answer into an error value', async () => {
    mockFetch({ ok: false, status: 503 });
    expect(await request('/health')).toEqual({ ok: false, error: 'The API answered with HTTP 503', status: 503 });
  });

  it('prefers the validation message the API sends', async () => {
    mockFetch({ ok: false, status: 400, json: async () => ({ message: ['url must be a URL address'] }) });
    expect(await request('/endpoints')).toEqual({ ok: false, error: 'url must be a URL address', status: 400 });
  });

  it('turns a network failure into an error value instead of throwing', async () => {
    mockFetch(new Error('ECONNREFUSED'));
    const result = await request('/health');
    expect(result.ok).toBe(false);
  });

  it('accepts empty 204 answers', async () => {
    mockFetch({ ok: true, status: 204 });
    expect(await request('/endpoints/1', { method: 'DELETE' })).toEqual({ ok: true, data: undefined });
  });
});

describe('getDeliveries', () => {
  it('sends the filters as query parameters', async () => {
    const fetchMock = mockFetch({ ok: true, status: 200, json: async () => [] });
    await getDeliveries({ status: 'failed', limit: 25 });
    expect(fetchMock.mock.calls[0][0]).toContain('/deliveries?status=failed&limit=25');
  });

  it('omits the query string when no filter is set', async () => {
    const fetchMock = mockFetch({ ok: true, status: 200, json: async () => [] });
    await getDeliveries();
    expect(String(fetchMock.mock.calls[0][0]).endsWith('/deliveries')).toBe(true);
  });
});

describe('getDeliveries with an endpoint', () => {
  it('sends the endpoint id next to the status', async () => {
    const fetchMock = mockFetch({ ok: true, status: 200, json: async () => [] });
    await getDeliveries({ status: 'pending', endpointId: 'abc' });
    expect(fetchMock.mock.calls[0][0]).toContain('/deliveries?status=pending&endpointId=abc');
  });
});

describe('lookups by id', () => {
  it('reads one delivery, its attempts and its event from the right paths', async () => {
    const fetchMock = mockFetch({ ok: true, status: 200, json: async () => ({}) });
    await getDelivery('d1');
    await getDeliveryAttempts('d1');
    await getEvent('e1');
    const urls = fetchMock.mock.calls.map((call) => String(call[0]));
    expect(urls[0].endsWith('/deliveries/d1')).toBe(true);
    expect(urls[1].endsWith('/deliveries/d1/attempts')).toBe(true);
    expect(urls[2].endsWith('/events/e1')).toBe(true);
  });

  it('encodes ids so they cannot change the path', async () => {
    const fetchMock = mockFetch({ ok: true, status: 200, json: async () => ({}) });
    await getDelivery('../health');
    expect(String(fetchMock.mock.calls[0][0]).endsWith('/deliveries/..%2Fhealth')).toBe(true);
  });
});

describe('failure status', () => {
  it('tells a missing record apart from other failures', async () => {
    mockFetch({ ok: false, status: 404, json: async () => ({ message: 'Delivery x not found' }) });
    expect(await getDelivery('x')).toEqual({ ok: false, error: 'Delivery x not found', status: 404 });
  });

  it('has no status when the API cannot be reached', async () => {
    mockFetch(new Error('ECONNREFUSED'));
    const result = await getDelivery('x');
    expect(result.ok === false && result.status).toBeUndefined();
  });
});
