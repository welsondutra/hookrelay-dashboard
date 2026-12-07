'use server';

import { revalidatePath } from 'next/cache';
import { createEndpoint, deleteEndpoint, redeliver, updateEndpoint } from '@/lib/api';

export type ActionResult = { ok: true } | { ok: false; error: string };

export async function redeliverAction(id: string): Promise<ActionResult> {
  const result = await redeliver(id);
  revalidatePath('/deliveries');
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
