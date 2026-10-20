import { prismaClient } from '../../prisma/prisma.js';
import { RegisterInput } from '../dtos/input/auth.input.js';
import { UserModel } from '../models/user.model.js';
import { hashPassword } from '../utils/hash.js';
import { signJwt } from '../utils/jwt.js';

export class AuthService {
  async register(data: RegisterInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('User already exists');
    }

    const hashedPassword = await hashPassword(data.password);

    const user = await prismaClient.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });

    return this.generateTokens(user);
  }

  generateTokens(user: UserModel) {
    const token = signJwt({ id: user.id, email: user.email }, '30m');
    const refreshToken = signJwt({ id: user.id, email: user.email }, '2d');

    return { token, refreshToken, user };
  }
}
