'use client';

import { Table, Td, Th, Tr, Wrap } from '@/components/DataTable/styles';
import { Name, Note, State } from './styles';

export interface EndpointRow {
  id: string;
  url: string;
  description: string | null;
  enabled: boolean;
  created: string;
}

export function EndpointsTable({ rows }: { rows: EndpointRow[] }) {
  return (
    <Wrap>
      <Table>
        <thead>
          <tr>
            <Th>Endpoint</Th>
            <Th>State</Th>
            <Th $numeric>Created</Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <Tr key={row.id}>
              <Td style={{ height: 52 }}>
                <Name title={row.url}>{row.url}</Name>
                {row.description && <Note>{row.description}</Note>}
              </Td>
              <Td><State $on={row.enabled}>{row.enabled ? 'Enabled' : 'Paused'}</State></Td>
              <Td $numeric $muted>{row.created}</Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </Wrap>
  );
}
