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

const TONES = { active: 'positive', paused: 'neutral', disabled: 'negative' } as const;

export const State = styled.span<{ $kind: keyof typeof TONES }>`
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 9px;
  border-radius: ${({ theme }) => theme.radius.control};
  background: ${({ $kind, theme }) => theme.colors.pill[TONES[$kind]].bg};
  color: ${({ $kind, theme }) => theme.colors.pill[TONES[$kind]].ink};
  font-size: 12px;
  font-weight: 500;
`;
