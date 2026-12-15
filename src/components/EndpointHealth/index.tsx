'use client';

import styled from 'styled-components';
import { Table, Td, Th, Tr, Truncate } from '@/components/DataTable/styles';
import { Panel } from '@/components/Panel';
import { formatCount } from '@/lib/format';
import type { EndpointHealth as Health } from '@/lib/overview';

/* Inside a narrow panel the cells use tighter padding so the columns never push past the card. */
const Compact = styled.div`
  th, td { padding-left: 8px; padding-right: 8px; }
  th:first-child, td:first-child { padding-left: 0; }
  th:last-child, td:last-child { padding-right: 0; }
`;

const Of = styled.span`
  margin-left: 4px;
  color: ${({ theme }) => theme.colors.muted};
`;

export function EndpointHealth({ rows }: { rows: Health[] }) {
  return (
    <Panel title="Endpoint health">
      <Compact>
      <Table>
        <thead>
          <tr>
            <Th>Endpoint</Th>
            <Th $numeric>Failed</Th>
            <Th $numeric>Success</Th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <Tr key={row.id}>
              <Td><Truncate style={{ maxWidth: 170 }} title={row.label}>{row.label}</Truncate></Td>
              <Td $numeric $mono $muted={row.failed === 0}>{formatCount(row.failed)}<Of>of {formatCount(row.total)}</Of></Td>
              <Td $numeric $mono $muted={row.successRate === null}>{row.successRate === null ? '–' : `${row.successRate.toFixed(1)}%`}</Td>
            </Tr>
          ))}
        </tbody>
      </Table>
      </Compact>
    </Panel>
  );
}
