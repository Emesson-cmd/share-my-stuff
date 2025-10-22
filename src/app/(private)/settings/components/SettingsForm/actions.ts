'use server';

import { userService } from '@/services/userService';
import { revalidatePath } from 'next/cache';

interface FormState {
  type?: 'success' | 'error';
  message?: string;
}

export async function updateUserAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const id = formData.get('id') as string;
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;

  console.log('Recebido:', { id, name, email });

  try {
    if (!id || !name || !email) {
      return { type: 'error', message: 'Campos obrigatórios.' };
    }

    await userService.update(id, name, email);
    revalidatePath(`/users/${id}`);

    return { type: 'success', message: 'Usuário atualizado com sucesso!' };
  } catch (err) {
    console.error('Erro ao atualizar usuário:', err);
    return { type: 'error', message: 'Erro ao atualizar usuário.' };
  }
}
