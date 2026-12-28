export type ParsedPayload = { ok: true; value: Record<string, unknown> } | { ok: false; error: string };

/** The API expects a JSON object, so arrays, strings and numbers are rejected with a clear message. */
export function parsePayload(text: string): ParsedPayload {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    return { ok: false, error: 'The payload is not valid JSON.' };
  }
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return { ok: false, error: 'The payload must be a JSON object, for example {"id": 42}.' };
  }
  return { ok: true, value: value as Record<string, unknown> };
}

const MAX_PREVIEW = 4000;

/** Pretty JSON for reading. A very large payload is cut so the page stays light, and the cut is reported. */
export function formatPayload(payload: Record<string, unknown>): { text: string; truncated: boolean } {
  const text = JSON.stringify(payload, null, 2);
  return text.length > MAX_PREVIEW ? { text: `${text.slice(0, MAX_PREVIEW)}\n…`, truncated: true } : { text, truncated: false };
}
