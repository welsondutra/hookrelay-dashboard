import { describe, expect, it } from 'vitest';
import { formatPayload, parsePayload } from './payload';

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

describe('formatPayload', () => {
  it('indents the JSON for reading', () => {
    expect(formatPayload({ id: 42 })).toEqual({ text: '{\n  "id": 42\n}', truncated: false });
  });

  it('cuts a very large payload and says so', () => {
    const result = formatPayload({ blob: 'x'.repeat(10000) });
    expect(result.truncated).toBe(true);
    expect(result.text.length).toBeLessThan(4100);
    expect(result.text.endsWith('…')).toBe(true);
  });
});
