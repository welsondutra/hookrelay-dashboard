import styled from 'styled-components';
import { Input } from '@/components/EndpointForm/styles';

export const Textarea = styled(Input).attrs({ as: 'textarea' })`
  height: auto;
  min-height: 140px;
  padding: 10px 12px;
  font-family: var(--font-figures), monospace;
  font-size: ${({ theme }) => theme.font.small};
  line-height: 1.6;
  resize: vertical;
`;
