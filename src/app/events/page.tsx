import { Columns } from '@/components/Columns';
import { EventForm } from '@/components/EventForm';
import { PageHeader } from '@/components/PageHeader';
import { Panel } from '@/components/Panel';

export const metadata = { title: 'Send event' };

export default function EventsPage() {
  return (
    <>
      <PageHeader title="Send event" subline="Ingest an event and hookrelay queues one delivery per enabled endpoint." />
      <Columns $side={420}>
        <EventForm />
        <Panel title="What happens next">
          <ol style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 10, lineHeight: 1.6 }}>
            <li>The event is stored and one delivery is queued for every enabled endpoint.</li>
            <li>Each request is signed with the endpoint secret, so the receiver can verify where it came from.</li>
            <li>A non-2xx answer or a timeout is retried with exponential backoff.</li>
            <li>After the last attempt the delivery is marked as failed and can be redelivered from the Deliveries page.</li>
          </ol>
        </Panel>
      </Columns>
    </>
  );
}
