'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { sendEventAction, type SendEventState } from '@/app/actions';
import { Button } from '@/components/Button';
import { Form, Input, Label, Message } from '@/components/EndpointForm/styles';
import { Panel } from '@/components/Panel';
import { formatCount } from '@/lib/format';
import { Textarea } from './styles';

const SAMPLE_PAYLOAD = '{\n  "id": 42,\n  "total": 129.9\n}';

export function EventForm() {
  const [state, action, pending] = useActionState<SendEventState, FormData>(sendEventAction, null);

  return (
    <Panel title="Send a test event">
      <Form action={action}>
        <Label>
          Event type
          <Input name="type" required defaultValue="order.created" autoComplete="off" />
        </Label>
        <Label>
          Payload (JSON)
          <Textarea name="payload" required defaultValue={SAMPLE_PAYLOAD} spellCheck={false} />
        </Label>
        <Button type="submit" variant="primary" disabled={pending}>
          {pending ? 'Sending…' : 'Send event'}
        </Button>
        {state && !state.ok && <Message $tone="error" role="alert">{state.error}</Message>}
        {state?.ok && (
          <Message $tone="info" role="status">
            {state.deliveries === 0
              ? `${state.type} was stored, but no endpoint is enabled to receive it.`
              : `${state.type} queued for ${formatCount(state.deliveries)} ${state.deliveries === 1 ? 'endpoint' : 'endpoints'}. `}
            {state.deliveries > 0 && <Link href="/deliveries" style={{ textDecoration: 'underline' }}>See the deliveries</Link>}
          </Message>
        )}
      </Form>
    </Panel>
  );
}
