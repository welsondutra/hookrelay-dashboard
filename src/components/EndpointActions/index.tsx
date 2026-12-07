'use client';

import { useState, useTransition } from 'react';
import { deleteEndpointAction, setEndpointEnabledAction } from '@/app/actions';
import { Button } from '@/components/Button';

interface EndpointActionsProps {
  id: string;
  enabled: boolean;
}

export function EndpointActions({ id, enabled }: EndpointActionsProps) {
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);

  return (
    <span style={{ display: 'inline-flex', gap: 8 }}>
      <Button
        type="button"
        disabled={pending}
        onClick={() => startTransition(async () => void (await setEndpointEnabledAction(id, !enabled)))}
      >
        {enabled ? 'Pause' : 'Resume'}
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
