'use client';

import { Table, Td, Th, Tr, Wrap } from '@/components/DataTable/styles';
import { EndpointActions } from '@/components/EndpointActions';
import type { EndpointRow } from '@/lib/endpoints';
import { Name, Note, State } from './styles';

export function EndpointsTable({ rows }: { rows: EndpointRow[] }) {
  return (
    <Wrap>
      <Table>
        <thead>
          <tr>
            <Th>Endpoint</Th>
            <Th>State</Th>
            <Th $numeric $hideBelow={900}>Created</Th>
            <Th $numeric><span className="sr-only">Actions</span></Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <Tr key={row.id}>
              <Td style={{ height: 52 }}>
                <Name title={row.url}>{row.url}</Name>
                {row.description && <Note>{row.description}</Note>}
              </Td>
              <Td>
                <State $kind={row.state.kind}>{row.state.label}</State>
                {row.state.detail && <Note title={row.state.detail}>{row.state.detail}</Note>}
              </Td>
              <Td $numeric $hideBelow={900} $muted>{row.created}</Td>
              <Td $numeric><EndpointActions id={row.id} enabled={row.enabled} disabledByFailures={row.state.kind === 'disabled'} /></Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </Wrap>
  );
}
