import { DeliveriesTable } from '@/components/DeliveriesTable';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState, ErrorState } from '@/components/State';
import { Tabs } from '@/components/Tabs';
import { getDeliveries, getEndpoints } from '@/lib/api';
import { formatCount } from '@/lib/format';
import { endpointLabels, parseStatus, toDeliveryRow } from '@/lib/rows';

export const metadata = { title: 'Deliveries' };

const FILTERS = [
  { label: 'All', value: undefined },
  { label: 'Pending', value: 'pending' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Failed', value: 'failed' },
] as const;

export default async function DeliveriesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const status = parseStatus((await searchParams).status);
  const [deliveries, endpoints] = await Promise.all([getDeliveries({ status, limit: 100 }), getEndpoints()]);

  const tabs = FILTERS.map((filter) => ({
    label: filter.label,
    href: filter.value ? `/deliveries?status=${filter.value}` : '/deliveries',
    active: filter.value === status,
  }));

  return (
    <>
      <PageHeader
        title="Deliveries"
        subline={deliveries.ok ? `Showing the latest ${formatCount(deliveries.data.length)}.` : undefined}
      />
      <Tabs items={tabs} label="Filter by status" />
      {!deliveries.ok ? (
        <ErrorState message={deliveries.error} />
      ) : deliveries.data.length === 0 ? (
        <EmptyState
          title={status ? `No ${status} deliveries` : 'No deliveries yet'}
          hint={status ? undefined : 'Send an event and it will show up here.'}
        />
      ) : (
        <DeliveriesTable
          rows={deliveries.data.map((delivery) =>
            toDeliveryRow(delivery, endpoints.ok ? endpointLabels(endpoints.data) : {}),
          )}
        />
      )}
    </>
  );
}
