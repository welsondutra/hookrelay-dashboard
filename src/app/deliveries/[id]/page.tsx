import { notFound } from 'next/navigation';
import { AutoRefresh } from '@/components/AutoRefresh';
import { AttemptHistory } from '@/components/AttemptHistory';
import { LinkButton } from '@/components/Button/LinkButton';
import { Facts } from '@/components/Facts';
import { PayloadView } from '@/components/PayloadView';
import { RedeliverButton } from '@/components/RedeliverButton';
import { PageHeader, SectionTitle } from '@/components/PageHeader';
import { EmptyState, ErrorState } from '@/components/State';
import { StatusPill } from '@/components/StatusPill';
import { getDelivery, getDeliveryAttempts, getEndpoints, getEvent } from '@/lib/api';
import { hasPending } from '@/lib/refresh';
import { toAttemptRows } from '@/lib/history';
import { endpointLabels, toDeliveryRow } from '@/lib/rows';

export const metadata = { title: 'Delivery' };

export default async function DeliveryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [delivery, endpoints, attempts] = await Promise.all([getDelivery(id), getEndpoints(), getDeliveryAttempts(id)]);

  if (!delivery.ok) {
    if (delivery.status === 404) notFound();
    return (
      <>
        <PageHeader title="Delivery" />
        <ErrorState message={delivery.error} />
      </>
    );
  }

  const event = await getEvent(delivery.data.eventId);
  const labels = endpoints.ok ? endpointLabels(endpoints.data) : {};
  const row = toDeliveryRow(delivery.data, labels);

  return (
    <>
      <PageHeader
        title={`Delivery ${row.shortId}`}
        subline={<StatusPill status={row.status} />}
        actions={
          <span style={{ display: 'inline-flex', gap: 8 }}>
            {row.canRedeliver && <RedeliverButton id={row.id} />}
            <LinkButton href="/deliveries">All deliveries</LinkButton>
          </span>
        }
      />
      <AutoRefresh active={hasPending([row.status])} />
      <Facts
        items={[
          { label: 'Delivery', value: delivery.data.id, mono: true },
          { label: 'Event', value: delivery.data.eventId, mono: true },
          { label: 'Event type', value: event.ok ? event.data.type : '–', mono: true },
          { label: 'Endpoint', value: row.endpoint },
          { label: 'Attempts', value: String(row.attempts), mono: true },
          { label: 'Last response', value: row.response, mono: true },
          { label: 'Last error', value: delivery.data.lastError ?? '–' },
          { label: row.status === 'delivered' ? 'Delivered at' : 'Next attempt', value: row.next },
          { label: 'Created', value: row.created },
        ]}
      />
      <section style={{ marginTop: 24 }}>
        <SectionTitle>Attempt history</SectionTitle>
        {!attempts.ok ? (
          <ErrorState message={attempts.error} />
        ) : attempts.data.length === 0 ? (
          <EmptyState title="No attempts yet" hint="The worker has not tried this delivery." />
        ) : (
          <AttemptHistory rows={toAttemptRows(attempts.data)} />
        )}
      </section>
      <section style={{ marginTop: 24 }}>
        <SectionTitle>Event payload</SectionTitle>
        {event.ok ? <PayloadView payload={event.data.payload} /> : <ErrorState message={event.error} />}
      </section>
    </>
  );
}
