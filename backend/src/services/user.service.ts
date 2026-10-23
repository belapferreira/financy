import { prismaClient } from '../../prisma/prisma.js';
import { UserModel } from '../models/user.model.js';
import { ResourceNotFoundError } from './errors/resource-not-found.js';

export class UserService {
  async findUserById(id: string): Promise<UserModel | null> {
    const user = await prismaClient.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new ResourceNotFoundError('User');
    }

    return user;
  }
}
