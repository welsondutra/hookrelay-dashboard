'use client';

import { useActionState } from 'react';
import { createEndpointAction, type CreateEndpointState } from '@/app/actions';
import { Button } from '@/components/Button';
import { Panel } from '@/components/Panel';
import { Form, Input, Label, Message, Secret } from './styles';

export function EndpointForm() {
  const [state, action, pending] = useActionState<CreateEndpointState, FormData>(createEndpointAction, null);

  return (
    <Panel title="Register an endpoint">
      <Form action={action}>
        <Label>
          URL
          <Input name="url" type="url" required placeholder="https://example.com/hooks" autoComplete="off" />
        </Label>
        <Label>
          Description
          <Input name="description" maxLength={200} placeholder="Optional, shown in the list" autoComplete="off" />
        </Label>
        <Button type="submit" variant="primary" disabled={pending}>
          {pending ? 'Registering…' : 'Register endpoint'}
        </Button>
        {state && !state.ok && <Message $tone="error" role="alert">{state.error}</Message>}
        {state?.ok && (
          <>
            <Message $tone="info">Registered {state.url}. This is the signing secret, copy it now: it is not shown again.</Message>
            <Secret>{state.secret}</Secret>
          </>
        )}
      </Form>
    </Panel>
  );
}
