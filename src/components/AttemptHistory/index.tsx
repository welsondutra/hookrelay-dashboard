'use client';

import { Table, Td, Th, Tr, Wrap } from '@/components/DataTable/styles';
import type { AttemptRow } from '@/lib/history';
import { Outcome } from './styles';

export function AttemptHistory({ rows }: { rows: AttemptRow[] }) {
  return (
    <Wrap>
      <Table>
        <thead>
          <tr>
            <Th>#</Th>
            <Th>Outcome</Th>
            <Th $numeric>Response</Th>
            <Th $numeric $hideBelow={640}>Duration</Th>
            <Th $hideBelow={900}>Error</Th>
            <Th $numeric $hideBelow={640}>When (UTC)</Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <Tr key={row.id}>
              <Td $mono>{row.number}</Td>
              <Td><Outcome $ok={row.succeeded}>{row.succeeded ? 'Succeeded' : 'Failed'}</Outcome></Td>
              <Td $numeric $mono $muted={row.response === '–'}>{row.response}</Td>
              <Td $numeric $mono $hideBelow={640}>{row.duration}</Td>
              <Td $hideBelow={900} $muted={!row.error}>{row.error || '–'}</Td>
              <Td $numeric $hideBelow={640} $muted>{row.at}</Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </Wrap>
  );
}
