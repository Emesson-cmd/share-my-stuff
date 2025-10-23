// src/app/settings/page.tsx (Server Component)
import { userRepository } from '@/repositories/userRepository';
import SettingsForm from './components/SettingsForm';

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!id) {
    return <div>User not found</div>;
  }

  const user = await userRepository.findById(id);

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <SettingsForm user={user as { id: string; name: string; email: string }} />
  );
}
