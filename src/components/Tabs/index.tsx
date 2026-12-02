'use client';

import Link from 'next/link';
import { Bar, Tab } from './styles';

export interface TabItem {
  label: string;
  href: string;
  active: boolean;
}

export function Tabs({ items, label }: { items: TabItem[]; label: string }) {
  return (
    <Bar aria-label={label}>
      {items.map((item) => (
        <Tab key={item.href} as={Link} href={item.href} $active={item.active} aria-current={item.active ? 'page' : undefined}>
          {item.label}
        </Tab>
      ))}
    </Bar>
  );
}
