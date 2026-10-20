import { prismaClient } from '../../prisma/prisma.js';
import { UserModel } from '../models/user.model.js';

export class UserService {
  async findUserById(id: string): Promise<UserModel | null> {
    const user = await prismaClient.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }
}
