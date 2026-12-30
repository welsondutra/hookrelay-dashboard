'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { REFRESH_MS, shouldPoll } from '@/lib/refresh';
import { Dot, Label } from './styles';

/** Re-renders the server page on an interval while `active`, so pending deliveries settle in front of you. */
export function AutoRefresh({ active }: { active: boolean }) {
  const router = useRouter();

  useEffect(() => {
    if (!active) return;
    let timer: ReturnType<typeof setInterval> | undefined;

    const sync = () => {
      clearInterval(timer);
      timer = undefined;
      if (!shouldPoll(active, document.hidden)) return;
      // Coming back to the tab shows fresh data right away instead of after the next tick.
      router.refresh();
      timer = setInterval(() => router.refresh(), REFRESH_MS);
    };

    timer = setInterval(() => router.refresh(), REFRESH_MS);
    document.addEventListener('visibilitychange', sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [active, router]);

  if (!active) return null;
  return (
    <Label role="status">
      <Dot aria-hidden />
      Live, every {REFRESH_MS / 1000} s
    </Label>
  );
}
