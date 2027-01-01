export type DeliveryStatus = 'pending' | 'delivered' | 'failed';

export interface Endpoint {
  id: string;
  url: string;
  description: string | null;
  enabled: boolean;
  /** Failed deliveries in a row since the last success, reset when the endpoint is re-enabled. */
  consecutiveFailures: number;
  /** Set when hookrelay switched the endpoint off by itself, null when it was paused by hand. */
  disabledReason: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Only the response to creating an endpoint carries the signing secret. */
export interface CreatedEndpoint extends Endpoint {
  secret: string;
}

export interface Delivery {
  id: string;
  eventId: string;
  endpointId: string;
  status: DeliveryStatus;
  attempts: number;
  nextAttemptAt: string | null;
  lastStatusCode: number | null;
  lastError: string | null;
  deliveredAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface IngestedEvent {
  id: string;
  type: string;
  deliveries: number;
}

/** One request made for a delivery, oldest first when listed. */
export interface DeliveryAttempt {
  id: string;
  deliveryId: string;
  attemptNumber: number;
  succeeded: boolean;
  statusCode: number | null;
  error: string | null;
  durationMs: number;
  createdAt: string;
}

export interface EventRecord {
  id: string;
  type: string;
  payload: Record<string, unknown>;
  createdAt: string;
}
