import type { DeliveryStatus } from './types';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Reads an endpoint id from a query string. Anything that is not a UUID is ignored instead of sent to the API. */
export function parseEndpointId(value: string | undefined): string | undefined {
  return value && UUID.test(value) ? value : undefined;
}

export interface DeliveryFilter {
  status?: DeliveryStatus;
  endpointId?: string;
}

/** The deliveries page URL for a filter, so changing one filter keeps the other. */
export function deliveriesHref(filter: DeliveryFilter): string {
  const query = new URLSearchParams();
  if (filter.status) query.set('status', filter.status);
  if (filter.endpointId) query.set('endpointId', filter.endpointId);
  return query.size > 0 ? `/deliveries?${query}` : '/deliveries';
}
