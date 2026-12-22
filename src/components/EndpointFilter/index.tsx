'use client';

import { useRouter } from 'next/navigation';
import { deliveriesHref } from '@/lib/filters';
import type { DeliveryStatus } from '@/lib/types';
import { Select, Wrap } from './styles';

interface EndpointFilterProps {
  endpoints: { id: string; label: string }[];
  selected?: string;
  status?: DeliveryStatus;
}

/** Changing the endpoint keeps the status filter, the URL stays the single source of truth. */
export function EndpointFilter({ endpoints, selected, status }: EndpointFilterProps) {
  const router = useRouter();

  return (
    <Wrap>
      Endpoint
      <Select
        value={selected ?? ''}
        onChange={(event) => router.push(deliveriesHref({ status, endpointId: event.target.value || undefined }))}
      >
        <option value="">All endpoints</option>
        {endpoints.map((endpoint) => (
          <option key={endpoint.id} value={endpoint.id}>{endpoint.label}</option>
        ))}
      </Select>
    </Wrap>
  );
}
