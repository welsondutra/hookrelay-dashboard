'use client';

import { AttemptPips } from '@/components/AttemptPips';
import { RowLink, Table, Td, Th, Tr, Truncate, Wrap } from '@/components/DataTable/styles';
import { RedeliverButton } from '@/components/RedeliverButton';
import { StatusPill } from '@/components/StatusPill';
import type { DeliveryRow } from '@/lib/rows';

export function DeliveriesTable({ rows }: { rows: DeliveryRow[] }) {
  return (
    <Wrap>
      <Table>
        <thead>
          <tr>
            <Th $hideBelow={640}>Delivery</Th>
            <Th>Endpoint</Th>
            <Th>Status</Th>
            <Th $hideBelow={640}>Attempts</Th>
            <Th $numeric $hideBelow={900}>Last response</Th>
            <Th $numeric $hideBelow={900}>Next attempt</Th>
            <Th $numeric $hideBelow={900}>Created</Th>
            <Th $numeric><span className="sr-only">Actions</span></Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <Tr key={row.id}>
              <Td $mono $hideBelow={640} title={row.id}>{row.shortId}</Td>
              <Td>
                <Truncate>
                  <RowLink href={`/deliveries/${row.id}`} title={`Open delivery ${row.shortId}`}>{row.endpoint}</RowLink>
                </Truncate>
              </Td>
              <Td><StatusPill status={row.status} /></Td>
              <Td $hideBelow={640}><AttemptPips attempts={row.attempts} status={row.status} /></Td>
              <Td $numeric $mono $hideBelow={900} $muted={row.response === '–'}>{row.response}</Td>
              <Td $numeric $hideBelow={900} $muted={row.next === '–'}>{row.next}</Td>
              <Td $numeric $hideBelow={900} $muted>{row.created}</Td>
              <Td $numeric>{row.canRedeliver && <RedeliverButton id={row.id} />}</Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </Wrap>
  );
}
