import styled from 'styled-components';

export const Pre = styled.pre`
  max-height: 360px;
  margin: 0;
  padding: 14px 16px;
  overflow: auto;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.card};
  font-family: var(--font-figures), monospace;
  font-size: ${({ theme }) => theme.font.small};
  line-height: 1.55;
`;

export const Note = styled.p`
  margin-top: 8px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.small};
`;
