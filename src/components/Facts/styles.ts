import styled from 'styled-components';

export const List = styled.dl`
  display: grid;
  grid-template-columns: 160px minmax(0, 1fr);
  gap: 0;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.card};
  font-size: ${({ theme }) => theme.font.body};

  @media (max-width: 640px) { grid-template-columns: 110px minmax(0, 1fr); }
`;

const cell = `
  padding: 12px 16px;
  border-bottom: 1px solid #1b1a1f;
  &:nth-last-child(-n + 2) { border-bottom: 0; }
`;

export const Term = styled.dt`
  ${cell}
  color: ${({ theme }) => theme.colors.muted};
`;

export const Detail = styled.dd<{ $mono?: boolean }>`
  ${cell}
  min-width: 0;
  overflow-wrap: anywhere;
  font-family: ${({ $mono }) => ($mono ? 'var(--font-figures), monospace' : 'inherit')};
  font-variant-numeric: tabular-nums;
`;
