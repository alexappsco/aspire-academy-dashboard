import InstructorWalletView from 'src/sections/instructor-wallet/view';
import { requireInstructorRole } from 'src/utils/role-access';

export default async function InstructorWalletPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await requireInstructorRole(locale);

  return <InstructorWalletView />;
}
