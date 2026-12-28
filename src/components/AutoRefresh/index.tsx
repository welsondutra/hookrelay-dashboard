'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { REFRESH_MS } from '@/lib/refresh';
import { Dot, Label } from './styles';

/** Re-renders the server page on an interval while `active`, so pending deliveries settle in front of you. */
export function AutoRefresh({ active }: { active: boolean }) {
  const router = useRouter();

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => router.refresh(), REFRESH_MS);
    return () => clearInterval(timer);
  }, [active, router]);

  if (!active) return null;
  return (
    <Label role="status">
      <Dot aria-hidden />
      Live, every {REFRESH_MS / 1000} s
    </Label>
  );
}
