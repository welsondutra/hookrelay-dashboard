'use client';

import { useState, useTransition } from 'react';
import { deleteEndpointAction, setEndpointEnabledAction } from '@/app/actions';
import { Button } from '@/components/Button';

interface EndpointActionsProps {
  id: string;
  enabled: boolean;
  /** True when hookrelay switched the endpoint off by itself after repeated failures. */
  disabledByFailures?: boolean;
}

export function EndpointActions({ id, enabled, disabledByFailures = false }: EndpointActionsProps) {
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);

  return (
    <span style={{ display: 'inline-flex', gap: 8 }}>
      <Button
        type="button"
        disabled={pending}
        onClick={() => startTransition(async () => void (await setEndpointEnabledAction(id, !enabled)))}
        title={disabledByFailures ? 'Starts again with a clean failure count' : undefined}
      >
        {enabled ? 'Pause' : disabledByFailures ? 'Re-enable' : 'Resume'}
      </Button>
      <Button
        type="button"
        disabled={pending}
        onBlur={() => setConfirming(false)}
        onClick={() => {
          if (!confirming) return setConfirming(true);
          startTransition(async () => void (await deleteEndpointAction(id)));
        }}
        title="Deleting an endpoint also removes its deliveries"
      >
        {confirming ? 'Confirm delete' : 'Delete'}
      </Button>
    </span>
  );
}
