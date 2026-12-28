'use server';

import { revalidatePath } from 'next/cache';
import { createEndpoint, deleteEndpoint, redeliver, sendEvent, updateEndpoint } from '@/lib/api';
import { parsePayload } from '@/lib/payload';

export type ActionResult = { ok: true } | { ok: false; error: string };

export async function redeliverAction(id: string): Promise<ActionResult> {
  const result = await redeliver(id);
  revalidatePath('/deliveries');
  revalidatePath(`/deliveries/${id}`);
  revalidatePath('/');
  return result.ok ? { ok: true } : { ok: false, error: result.error };
}

export type CreateEndpointState = { ok: true; url: string; secret: string } | { ok: false; error: string } | null;

export async function createEndpointAction(_previous: CreateEndpointState, formData: FormData): Promise<CreateEndpointState> {
  const url = String(formData.get('url') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();
  if (!url) return { ok: false, error: 'Enter the URL that events should be delivered to.' };

  const result = await createEndpoint({ url, description: description || undefined });
  if (!result.ok) return { ok: false, error: result.error };

  revalidatePath('/endpoints');
  return { ok: true, url: result.data.url, secret: result.data.secret };
}

export async function setEndpointEnabledAction(id: string, enabled: boolean): Promise<ActionResult> {
  const result = await updateEndpoint(id, { enabled });
  revalidatePath('/endpoints');
  return result.ok ? { ok: true } : { ok: false, error: result.error };
}

export async function deleteEndpointAction(id: string): Promise<ActionResult> {
  const result = await deleteEndpoint(id);
  revalidatePath('/endpoints');
  revalidatePath('/deliveries');
  return result.ok ? { ok: true } : { ok: false, error: result.error };
}

export type SendEventState = { ok: true; type: string; deliveries: number } | { ok: false; error: string } | null;

export async function sendEventAction(_previous: SendEventState, formData: FormData): Promise<SendEventState> {
  const type = String(formData.get('type') ?? '').trim();
  if (!type) return { ok: false, error: 'Enter an event type, for example order.created.' };

  const payload = parsePayload(String(formData.get('payload') ?? ''));
  if (!payload.ok) return { ok: false, error: payload.error };

  const result = await sendEvent({ type, payload: payload.value });
  if (!result.ok) return { ok: false, error: result.error };

  revalidatePath('/deliveries');
  revalidatePath('/');
  return { ok: true, type: result.data.type, deliveries: result.data.deliveries };
}
