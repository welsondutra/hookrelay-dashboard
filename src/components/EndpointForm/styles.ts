import styled from 'styled-components';

export const Form = styled.form`
  display: grid;
  gap: 14px;
`;

export const Label = styled.label`
  display: grid;
  gap: 6px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.small};
`;

export const Input = styled.input`
  height: ${({ theme }) => theme.size.control};
  padding: 0 12px;
  border: 1px solid ${({ theme }) => theme.colors.control};
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.ground};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font.body};

  &::placeholder { color: ${({ theme }) => theme.colors.muted}; }
  &:focus { border-color: ${({ theme }) => theme.colors.accent}; outline: none; }
`;

export const Message = styled.p<{ $tone: 'error' | 'info' }>`
  color: ${({ $tone, theme }) => ($tone === 'error' ? theme.colors.negative : theme.colors.muted)};
  font-size: ${({ theme }) => theme.font.small};
`;

export const Secret = styled.code`
  display: block;
  padding: 10px 12px;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.ground};
  border: 1px solid ${({ theme }) => theme.colors.control};
  font-family: var(--font-figures), monospace;
  font-size: ${({ theme }) => theme.font.small};
  word-break: break-all;
  user-select: all;
`;
