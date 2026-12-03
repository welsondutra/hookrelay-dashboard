import styled from 'styled-components';

export const Name = styled.span`
  display: block;
  max-width: 420px;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: var(--font-figures), monospace;
`;

export const Note = styled.span`
  display: block;
  margin-top: 2px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.small};
`;

export const State = styled.span<{ $on: boolean }>`
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 9px;
  border-radius: ${({ theme }) => theme.radius.control};
  background: ${({ $on, theme }) => ($on ? theme.colors.pill.positive.bg : theme.colors.pill.neutral.bg)};
  color: ${({ $on, theme }) => ($on ? theme.colors.pill.positive.ink : theme.colors.pill.neutral.ink)};
  font-size: 12px;
  font-weight: 500;
`;
