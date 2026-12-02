import styled from 'styled-components';

export const Bar = styled.nav`
  display: flex;
  gap: 24px;
  margin-bottom: 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

/* The selection is a 1px accent line exactly as wide as the label, sitting on the bar's own rule. */
export const Tab = styled.a<{ $active: boolean }>`
  position: relative;
  padding: 0 0 10px;
  color: ${({ $active, theme }) => ($active ? theme.colors.text : theme.colors.muted)};
  font-size: 14px;

  &:hover { color: ${({ theme }) => theme.colors.text}; }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 1px;
    background: ${({ $active, theme }) => ($active ? theme.colors.accent : 'transparent')};
  }
`;
