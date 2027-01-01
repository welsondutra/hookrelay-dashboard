import { formatAgo } from './format';
import type { Endpoint } from './types';

export type EndpointStateKind = 'active' | 'paused' | 'disabled';

export interface EndpointState {
  kind: EndpointStateKind;
  label: string;
  /** Why the endpoint is in that state, when there is something worth saying. */
  detail: string | null;
}

export interface EndpointRow {
  id: string;
  url: string;
  description: string | null;
  enabled: boolean;
  state: EndpointState;
  created: string;
}

/** A switched off endpoint with a reason was disabled by hookrelay, without one it was paused by hand. */
export function describeEndpointState(endpoint: Pick<Endpoint, 'enabled' | 'consecutiveFailures' | 'disabledReason'>): EndpointState {
  if (endpoint.enabled) {
    const failures = endpoint.consecutiveFailures;
    return {
      kind: 'active',
      label: 'Enabled',
      detail: failures > 0 ? `${failures} ${failures === 1 ? 'failure' : 'failures'} in a row` : null,
    };
  }
  if (endpoint.disabledReason) {
    return { kind: 'disabled', label: 'Disabled', detail: endpoint.disabledReason };
  }
  return { kind: 'paused', label: 'Paused', detail: null };
}

export function toEndpointRow(endpoint: Endpoint, now: Date = new Date()): EndpointRow {
  return {
    id: endpoint.id,
    url: endpoint.url,
    description: endpoint.description,
    enabled: endpoint.enabled,
    state: describeEndpointState(endpoint),
    created: formatAgo(endpoint.createdAt, now),
  };
}
