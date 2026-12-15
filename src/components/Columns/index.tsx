'use client';

import styled from 'styled-components';

/** A main column with a fixed side column. Stacks on narrow screens. */
export const Columns = styled.div<{ $side?: number }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr) ${({ $side = 360 }) => $side}px;
  gap: ${({ theme }) => theme.space.gap};
  align-items: start;

  /* Grid items default to min-width: auto, which lets a wide table push the whole page sideways. */
  > * { min-width: 0; }

  @media (max-width: 1100px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;
