'use client';

import { formatPayload } from '@/lib/payload';
import { Note, Pre } from './styles';

export function PayloadView({ payload }: { payload: Record<string, unknown> }) {
  const { text, truncated } = formatPayload(payload);
  return (
    <>
      <Pre tabIndex={0} aria-label="Event payload">{text}</Pre>
      {truncated && <Note>The payload is longer than what is shown here.</Note>}
    </>
  );
}
