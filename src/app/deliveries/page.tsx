import { LinkButton } from '@/components/Button/LinkButton';
import { AutoRefresh } from '@/components/AutoRefresh';
import { DeliveriesTable } from '@/components/DeliveriesTable';
import { EndpointFilter } from '@/components/EndpointFilter';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState, ErrorState } from '@/components/State';
import { Tabs } from '@/components/Tabs';
import { getDeliveries, getEndpoints } from '@/lib/api';
import { deliveriesHref, parseEndpointId } from '@/lib/filters';
import { formatCount } from '@/lib/format';
import { hasPending } from '@/lib/refresh';
import { endpointLabels, parseStatus, toDeliveryRow } from '@/lib/rows';

export const metadata = { title: 'Deliveries' };

const FILTERS = [
  { label: 'All', value: undefined },
  { label: 'Pending', value: 'pending' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Failed', value: 'failed' },
] as const;

export default async function DeliveriesPage({ searchParams }: { searchParams: Promise<{ status?: string; endpointId?: string }> }) {
  const params = await searchParams;
  const status = parseStatus(params.status);
  const endpointId = parseEndpointId(params.endpointId);
  const [deliveries, endpoints] = await Promise.all([getDeliveries({ status, endpointId, limit: 100 }), getEndpoints()]);

  const labels = endpoints.ok ? endpointLabels(endpoints.data) : {};
  const filtered = endpointId ? (labels[endpointId] ?? 'a deleted endpoint') : undefined;

  const tabs = FILTERS.map((filter) => ({
    label: filter.label,
    href: deliveriesHref({ status: filter.value, endpointId }),
    active: filter.value === status,
  }));

  return (
    <>
      <PageHeader
        title="Deliveries"
        subline={
          deliveries.ok
            ? `Showing the latest ${formatCount(deliveries.data.length)}${filtered ? ` for ${filtered}` : ''}.`
            : undefined
        }
        actions={
          endpointId && (
            <LinkButton href={deliveriesHref({ status })}>Clear endpoint</LinkButton>
          )
        }
      />
      <Tabs items={tabs} label="Filter by status" />
      <AutoRefresh active={deliveries.ok && hasPending(deliveries.data.map((delivery) => delivery.status))} />
      {endpoints.ok && endpoints.data.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <EndpointFilter
            endpoints={endpoints.data.map((endpoint) => ({ id: endpoint.id, label: labels[endpoint.id] }))}
            selected={endpointId}
            status={status}
          />
        </div>
      )}
      {!deliveries.ok ? (
        <ErrorState message={deliveries.error} />
      ) : deliveries.data.length === 0 ? (
        <EmptyState
          title={status ? `No ${status} deliveries` : filtered ? 'No deliveries for this endpoint' : 'No deliveries yet'}
          hint={status || filtered ? undefined : 'Send an event and it will show up here.'}
        />
      ) : (
        <DeliveriesTable
          rows={deliveries.data.map((delivery) =>
            toDeliveryRow(delivery, labels),
          )}
        />
      )}
    </>
  );
}
