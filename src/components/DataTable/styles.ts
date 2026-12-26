import Link from 'next/link';
import styled from 'styled-components';

export const Wrap = styled.div`
  overflow-x: auto;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.card};
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: ${({ theme }) => theme.font.body};
`;

/** Secondary columns drop out below a breakpoint so the table fits the screen instead of scrolling. */
const hideBelow = (width?: number) => (width ? `@media (max-width: ${width}px) { display: none; }` : '');

export const Th = styled.th<{ $numeric?: boolean; $hideBelow?: number }>`
  height: 36px;
  padding: 0 16px;
  text-align: ${({ $numeric }) => ($numeric ? 'right' : 'left')};
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.small};
  font-weight: 400;
  white-space: nowrap;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  ${({ $hideBelow }) => hideBelow($hideBelow)}
  @media (max-width: 900px) { padding: 0 10px; }
`;

export const Td = styled.td<{ $numeric?: boolean; $mono?: boolean; $muted?: boolean; $hideBelow?: number }>`
  height: ${({ theme }) => theme.size.row};
  padding: 0 16px;
  text-align: ${({ $numeric }) => ($numeric ? 'right' : 'left')};
  color: ${({ $muted, theme }) => ($muted ? theme.colors.muted : theme.colors.text)};
  font-family: ${({ $mono }) => ($mono ? 'var(--font-figures), monospace' : 'inherit')};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
  ${({ $hideBelow }) => hideBelow($hideBelow)}
  @media (max-width: 900px) { padding: 0 10px; }
`;

export const Tr = styled.tr`
  &:last-child > td { border-bottom: 0; }
`;

export const Truncate = styled.span`
  display: block;
  max-width: min(320px, 28vw);
  overflow: hidden;
  text-overflow: ellipsis;
`;

/** A cell link looks like text until it is hovered, the accent line keeps to the selection rule. */
export const RowLink = styled(Link)`
  color: inherit;
  text-decoration: none;

  &:hover { text-decoration: underline; text-decoration-color: ${({ theme }) => theme.colors.accent}; text-underline-offset: 3px; }
`;
