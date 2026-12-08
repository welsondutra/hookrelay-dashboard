import { describe, expect, it } from 'vitest';
import { parsePayload } from './payload';

describe('parsePayload', () => {
  it('accepts a JSON object', () => {
    expect(parsePayload('{"id": 42}')).toEqual({ ok: true, value: { id: 42 } });
  });

  it('rejects invalid JSON', () => {
    expect(parsePayload('{id: 42}')).toEqual({ ok: false, error: 'The payload is not valid JSON.' });
  });

  it('rejects values that are not objects', () => {
    for (const text of ['[1, 2]', '"text"', '42', 'null']) {
      expect(parsePayload(text).ok).toBe(false);
    }
  });
});
