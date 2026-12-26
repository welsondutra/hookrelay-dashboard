'use client';

import type { ReactNode } from 'react';
import { Detail, List, Term } from './styles';

export interface Fact {
  label: string;
  value: ReactNode;
  mono?: boolean;
}

/** Label and value pairs for the record a page is about. */
export function Facts({ items }: { items: Fact[] }) {
  return (
    <List>
      {items.map((item) => (
        <FactRow key={item.label} item={item} />
      ))}
    </List>
  );
}

function FactRow({ item }: { item: Fact }) {
  return (
    <>
      <Term>{item.label}</Term>
      <Detail $mono={item.mono}>{item.value}</Detail>
    </>
  );
}
