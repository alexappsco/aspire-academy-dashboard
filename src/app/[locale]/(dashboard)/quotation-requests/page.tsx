import PrivateRequestsListView from '@/sections/private-requests/view';
import { requireInstructorRole } from 'src/utils/role-access';

export default async function QuotationRequestsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await requireInstructorRole(locale);

  return <PrivateRequestsListView />;
}
