'use server';

import { revalidatePath } from 'next/cache';
import { redeliver } from '@/lib/api';

export type ActionResult = { ok: true } | { ok: false; error: string };

export async function redeliverAction(id: string): Promise<ActionResult> {
  const result = await redeliver(id);
  revalidatePath('/deliveries');
  revalidatePath('/');
  return result.ok ? { ok: true } : { ok: false, error: result.error };
}
