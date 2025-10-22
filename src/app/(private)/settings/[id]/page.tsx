// src/app/settings/page.tsx (Server Component)
import { userRepository } from '@/repositories/userRepository';
import SettingsForm from './components/SettingsForm';

export default async function SettingsPage({
  params,
}: {
  params: { id: string };
}) {
  if (!params.id) {
    return <div>User not found</div>;
  }

  const user = await userRepository.findById(params.id);

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <SettingsForm user={user as { id: string; name: string; email: string }} />
  );
}
