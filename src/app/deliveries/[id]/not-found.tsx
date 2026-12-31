import { LinkButton } from '@/components/Button/LinkButton';
import { PageHeader } from '@/components/PageHeader';
import { EmptyState } from '@/components/State';

export default function DeliveryNotFound() {
  return (
    <>
      <PageHeader title="Delivery" actions={<LinkButton href="/deliveries">All deliveries</LinkButton>} />
      <EmptyState title="Delivery not found" hint="It may have been removed together with its endpoint." />
    </>
  );
}
