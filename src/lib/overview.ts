import { describeUrl } from './format';
import type { Delivery, Endpoint } from './types';

export interface EndpointHealth {
  id: string;
  label: string;
  total: number;
  failed: number;
  /** Delivered share among deliveries that have an outcome, or null when none has one yet. */
  successRate: number | null;
}

export interface Summary {
  total: number;
  delivered: number;
  pending: number;
  failed: number;
  successRate: number | null;
  endpoints: EndpointHealth[];
}

/** delivered / (delivered + failed), as a percentage with one decimal. Pending ones have no outcome yet. */
export function successRate(delivered: number, failed: number): number | null {
  const settled = delivered + failed;
  return settled === 0 ? null : Math.round((delivered / settled) * 1000) / 10;
}

/** Everything the overview shows is derived from the same list, so the numbers always agree. */
export function summarize(deliveries: Delivery[], endpoints: Endpoint[]): Summary {
  const count = (status: Delivery['status']) => deliveries.filter((delivery) => delivery.status === status).length;
  const delivered = count('delivered');
  const failed = count('failed');

  const health = endpoints
    .map((endpoint) => {
      const own = deliveries.filter((delivery) => delivery.endpointId === endpoint.id);
      const ownDelivered = own.filter((delivery) => delivery.status === 'delivered').length;
      const ownFailed = own.filter((delivery) => delivery.status === 'failed').length;
      return {
        id: endpoint.id,
        label: describeUrl(endpoint.url),
        total: own.length,
        failed: ownFailed,
        successRate: successRate(ownDelivered, ownFailed),
      };
    })
    .sort((a, b) => b.failed - a.failed || b.total - a.total);

  return {
    total: deliveries.length,
    delivered,
    pending: count('pending'),
    failed,
    successRate: successRate(delivered, failed),
    endpoints: health,
  };
}
