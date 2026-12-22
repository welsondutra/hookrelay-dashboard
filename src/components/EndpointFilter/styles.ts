import styled from 'styled-components';

export const Wrap = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.font.small};
`;

export const Select = styled.select`
  height: ${({ theme }) => theme.size.control};
  max-width: 280px;
  padding: 0 10px;
  border: 1px solid ${({ theme }) => theme.colors.control};
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.ground};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.font.body};

  &:focus { border-color: ${({ theme }) => theme.colors.accent}; outline: none; }
`;
