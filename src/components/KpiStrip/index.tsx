'use client';

import { Cell, Label, Strip, Unit, Value } from './styles';

export interface Kpi {
  label: string;
  value: string;
  unit?: string;
  lead?: boolean;
  /** Colour says good or bad, so only a bad number is toned. */
  tone?: 'negative';
}

/** One container split by hairlines: no tile, icon or sparkline per figure. */
export function KpiStrip({ items }: { items: Kpi[] }) {
  return (
    <Strip>
      {items.map((item) => (
        <Cell key={item.label}>
          <Label>{item.label}</Label>
          <Value $lead={item.lead} $tone={item.tone}>
            {item.value}
            {item.unit && <Unit>{item.unit}</Unit>}
          </Value>
        </Cell>
      ))}
    </Strip>
  );
}
