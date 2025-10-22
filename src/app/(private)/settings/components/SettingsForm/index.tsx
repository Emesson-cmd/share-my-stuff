'use client';

import { useEffect, useState } from 'react';
import { useFormState } from 'react-dom';
import Title from '@/app/components/ui/Title';
import { Button, Label, TextInput, Toast } from 'flowbite-react';
import { HiCheck, HiX } from 'react-icons/hi';
import { updateUserAction } from './actions';

export default function SettingsForm({
  user,
}: {
  user: { id: string; name: string; email: string };
}) {
  const [state, formAction] = useFormState(updateUserAction, {});
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (state?.message) setShowToast(true);
    const t = setTimeout(() => setShowToast(false), 3000);
    return () => clearTimeout(t);
  }, [state]);

  return (
    <div>
      <Title>Settings</Title>
      <form
        className="flex max-w-md flex-col gap-4"
        action={formAction}
        encType="multipart/form-data"
      >
        <input type="hidden" name="id" value={user.id} />

        <div>
          <Label htmlFor="name" color="dark">
            Name
          </Label>
          <TextInput
            id="name"
            name="name"
            type="text"
            placeholder="name"
            required
            defaultValue={user.name ?? ''}
          />
        </div>

        <div>
          <Label htmlFor="email" color="dark">
            Email
          </Label>
          <TextInput
            id="email"
            name="email"
            type="email"
            placeholder="name@flowbite.com"
            required
            defaultValue={user.email}
          />
        </div>

        <Button type="submit">Submit</Button>
      </form>

      {showToast && (
        <div className="fixed bottom-4 right-4">
          <Toast>
            {state?.type === 'success' ? (
              <HiCheck className="h-5 w-5 text-green-500" />
            ) : (
              <HiX className="h-5 w-5 text-red-500" />
            )}
            <div className="pl-3 text-sm font-normal">{state?.message}</div>
          </Toast>
        </div>
      )}
    </div>
  );
}
