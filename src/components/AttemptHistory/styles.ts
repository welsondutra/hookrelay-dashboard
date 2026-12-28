import styled from 'styled-components';

export const Outcome = styled.span<{ $ok: boolean }>`
  color: ${({ $ok, theme }) => ($ok ? theme.colors.positive : theme.colors.negative)};
`;
