'use client';

import { useState, useTransition } from 'react';
import { redeliverAction } from '@/app/actions';
import { Button } from '@/components/Button';

export function RedeliverButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    setError(null);
    startTransition(async () => {
      const result = await redeliverAction(id);
      if (!result.ok) setError(result.error);
    });
  }

  return (
    <Button type="button" onClick={handleClick} disabled={pending} title={error ?? 'Requeue this delivery with a fresh attempt budget'}>
      {pending ? 'Requeuing…' : error ? 'Retry' : 'Redeliver'}
    </Button>
  );
}
