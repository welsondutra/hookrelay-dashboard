import { Columns } from '@/components/Columns';
import { SectionTitle } from '@/components/PageHeader';
import { LinkButton } from '@/components/Button/LinkButton';
import { DeliveriesTable } from '@/components/DeliveriesTable';
import { EndpointHealth } from '@/components/EndpointHealth';
import { KpiStrip } from '@/components/KpiStrip';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState, ErrorState } from '@/components/State';
import { getDeliveries, getEndpoints } from '@/lib/api';
import { formatCount } from '@/lib/format';
import { summarize } from '@/lib/overview';
import { endpointLabels, toDeliveryRow } from '@/lib/rows';

export const metadata = { title: 'Overview' };

const WINDOW = 100;

export default async function OverviewPage() {
  const [deliveries, endpoints] = await Promise.all([getDeliveries({ limit: WINDOW }), getEndpoints()]);

  if (!deliveries.ok || !endpoints.ok) {
    return (
      <>
        <PageHeader title="Overview" />
        <ErrorState message={!deliveries.ok ? deliveries.error : !endpoints.ok ? endpoints.error : ''} />
      </>
    );
  }

  const summary = summarize(deliveries.data, endpoints.data);
  const labels = endpointLabels(endpoints.data);
  const latestRows = deliveries.data.slice(0, 6).map((delivery) => toDeliveryRow(delivery, labels));
  const failedRows = deliveries.data
    .filter((delivery) => delivery.status === 'failed')
    .slice(0, 5)
    .map((delivery) => toDeliveryRow(delivery, labels));

  const finding =
    summary.total === 0
      ? 'No deliveries yet. Send an event to see them here.'
      : summary.failed > 0
        ? `${formatCount(summary.failed)} ${summary.failed === 1 ? 'delivery' : 'deliveries'} failed after every attempt and need a decision.`
        : 'Every settled delivery got through.';

  return (
    <>
      <PageHeader
        title="Overview"
        subline={`${finding} Based on the latest ${formatCount(summary.total)}.`}
        actions={
          summary.failed > 0 && (
            <LinkButton variant="primary" href="/deliveries?status=failed">
              Review failed
            </LinkButton>
          )
        }
      />
      <KpiStrip
        items={[
          { label: 'Failed', value: formatCount(summary.failed), lead: true, tone: summary.failed > 0 ? 'negative' : undefined },
          { label: 'Delivered', value: formatCount(summary.delivered) },
          { label: 'Pending', value: formatCount(summary.pending) },
          { label: 'Success rate', value: summary.successRate === null ? '–' : summary.successRate.toFixed(1), unit: summary.successRate === null ? undefined : '%' },
        ]}
      />
      <Columns $side={420}>
        <section>
          {failedRows.length > 0 ? (
            <DeliveriesTable rows={failedRows} />
          ) : (
            <EmptyState title="Nothing needs attention" hint="Deliveries that exhaust their attempts will be listed here." />
          )}
        </section>
        <EndpointHealth rows={summary.endpoints} />
      </Columns>
      {latestRows.length > 0 && (
        <section style={{ marginTop: 24 }}>
          <SectionTitle>Latest deliveries</SectionTitle>
          <DeliveriesTable rows={latestRows} />
        </section>
      )}
    </>
  );
}
