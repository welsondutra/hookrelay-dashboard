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
