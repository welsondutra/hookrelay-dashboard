import { Columns } from '@/components/Columns';
import { EndpointForm } from '@/components/EndpointForm';
import { EndpointsTable } from '@/components/EndpointsTable';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState, ErrorState } from '@/components/State';
import { getEndpoints } from '@/lib/api';
import { formatAgo, formatCount } from '@/lib/format';

export const metadata = { title: 'Endpoints' };

export default async function EndpointsPage() {
  const endpoints = await getEndpoints();

  return (
    <>
      <PageHeader
        title="Endpoints"
        subline={endpoints.ok ? `${formatCount(endpoints.data.length)} registered, ${formatCount(endpoints.data.filter((e) => e.enabled).length)} receiving events.` : undefined}
      />
      <Columns>
        <div>
          {!endpoints.ok ? (
            <ErrorState message={endpoints.error} />
          ) : endpoints.data.length === 0 ? (
            <EmptyState title="No endpoints yet" hint="Register a URL and hookrelay will deliver events to it." />
          ) : (
            <EndpointsTable
              rows={endpoints.data.map((endpoint) => ({
                id: endpoint.id,
                url: endpoint.url,
                description: endpoint.description,
                enabled: endpoint.enabled,
                created: formatAgo(endpoint.createdAt),
              }))}
            />
          )}
        </div>
        <EndpointForm />
      </Columns>
    </>
  );
}
