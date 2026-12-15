'use client';

import Link from 'next/link';
import type { ComponentProps } from 'react';
import styled from 'styled-components';
import { buttonStyles, type ButtonVariant } from './styles';

const StyledLink = styled(Link)<{ $variant?: ButtonVariant }>`
  ${buttonStyles}
`;

export function LinkButton({ variant = 'ghost', ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <StyledLink $variant={variant} {...props} />;
}
