import { notFound } from 'next/navigation';
import { LinkButton } from '@/components/Button/LinkButton';
import { Facts } from '@/components/Facts';
import { PageHeader } from '@/components/PageHeader';
import { ErrorState } from '@/components/State';
import { StatusPill } from '@/components/StatusPill';
import { getDelivery, getEndpoints } from '@/lib/api';
import { endpointLabels, toDeliveryRow } from '@/lib/rows';

export const metadata = { title: 'Delivery' };

export default async function DeliveryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [delivery, endpoints] = await Promise.all([getDelivery(id), getEndpoints()]);

  if (!delivery.ok) {
    if (delivery.status === 404) notFound();
    return (
      <>
        <PageHeader title="Delivery" />
        <ErrorState message={delivery.error} />
      </>
    );
  }

  const labels = endpoints.ok ? endpointLabels(endpoints.data) : {};
  const row = toDeliveryRow(delivery.data, labels);

  return (
    <>
      <PageHeader
        title={`Delivery ${row.shortId}`}
        subline={<StatusPill status={row.status} />}
        actions={<LinkButton href="/deliveries">All deliveries</LinkButton>}
      />
      <Facts
        items={[
          { label: 'Delivery', value: delivery.data.id, mono: true },
          { label: 'Event', value: delivery.data.eventId, mono: true },
          { label: 'Endpoint', value: row.endpoint },
          { label: 'Attempts', value: String(row.attempts), mono: true },
          { label: 'Last response', value: row.response, mono: true },
          { label: 'Last error', value: delivery.data.lastError ?? '–' },
          { label: row.status === 'delivered' ? 'Delivered at' : 'Next attempt', value: row.next },
          { label: 'Created', value: row.created },
        ]}
      />
    </>
  );
}
