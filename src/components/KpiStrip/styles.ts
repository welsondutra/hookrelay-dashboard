import styled from 'styled-components';

export const Strip = styled.dl`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  margin: 0 0 ${({ theme }) => theme.space.gap};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.card};

  @media (max-width: 720px) {
    grid-auto-flow: row;
    grid-auto-columns: auto;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const Cell = styled.div`
  padding: 18px 24px;

  & + & { border-left: 1px solid ${({ theme }) => theme.colors.border}; }

  @media (max-width: 720px) {
    &:nth-child(odd) { border-left: 0; }
    &:nth-child(n + 3) { border-top: 1px solid ${({ theme }) => theme.colors.border}; }
  }
`;

export const Label = styled.dt`
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.small};
`;

/* The answer figure leads: 1.3x or more of its siblings. */
export const Value = styled.dd<{ $lead?: boolean; $tone?: 'negative' }>`
  margin: 6px 0 0;
  font-family: var(--font-figures), monospace;
  font-size: ${({ $lead, theme }) => ($lead ? '30px' : theme.font.kpi)};
  font-weight: 400;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
  color: ${({ $tone, theme }) => ($tone === 'negative' ? theme.colors.negative : 'inherit')};
`;

export const Unit = styled.span`
  margin-left: 3px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
`;
