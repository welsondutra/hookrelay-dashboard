import { EventForm } from '@/components/EventForm';
import { PageHeader } from '@/components/PageHeader';

export const metadata = { title: 'Send event' };

export default function EventsPage() {
  return (
    <>
      <PageHeader title="Send event" subline="Ingest an event and hookrelay queues one delivery per enabled endpoint." />
      <div style={{ maxWidth: 560 }}>
        <EventForm />
      </div>
    </>
  );
}
