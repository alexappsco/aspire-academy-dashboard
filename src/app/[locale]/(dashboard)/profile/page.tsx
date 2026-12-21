import InstructorProfileView from 'src/sections/profile/view';
import { requireInstructorRole } from 'src/utils/role-access';

export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await requireInstructorRole(locale);

  return <InstructorProfileView />;
}
