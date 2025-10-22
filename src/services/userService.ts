import { userRepository } from '@/repositories/userRepository';

export const userService = {
  async create(name: string, email: string) {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw new Error('User already exists');
    }

    return userRepository.create({ name, email });
  },

  async findAll() {
    return userRepository.findAll();
  },

  async findById(id: string) {
    return userRepository.findById(id);
  },

  async update(id: string, name: string, email: string) {
    return userRepository.update(id, { name, email });
  },
};
