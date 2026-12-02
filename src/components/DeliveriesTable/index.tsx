'use client';

import { AttemptPips } from '@/components/AttemptPips';
import { Table, Td, Th, Tr, Truncate, Wrap } from '@/components/DataTable/styles';
import { RedeliverButton } from '@/components/RedeliverButton';
import { StatusPill } from '@/components/StatusPill';
import type { DeliveryRow } from '@/lib/rows';

export function DeliveriesTable({ rows }: { rows: DeliveryRow[] }) {
  return (
    <Wrap>
      <Table>
        <thead>
          <tr>
            <Th>Delivery</Th>
            <Th>Endpoint</Th>
            <Th>Status</Th>
            <Th>Attempts</Th>
            <Th $numeric>Last response</Th>
            <Th $numeric>Next attempt</Th>
            <Th $numeric>Created</Th>
            <Th $numeric><span className="sr-only">Actions</span></Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <Tr key={row.id}>
              <Td $mono title={row.id}>{row.shortId}</Td>
              <Td><Truncate>{row.endpoint}</Truncate></Td>
              <Td><StatusPill status={row.status} /></Td>
              <Td><AttemptPips attempts={row.attempts} status={row.status} /></Td>
              <Td $numeric $mono $muted={row.response === '–'}>{row.response}</Td>
              <Td $numeric $muted={row.next === '–'}>{row.next}</Td>
              <Td $numeric $muted>{row.created}</Td>
              <Td $numeric>{row.canRedeliver && <RedeliverButton id={row.id} />}</Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </Wrap>
  );
}
