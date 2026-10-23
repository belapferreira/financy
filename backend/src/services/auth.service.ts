import { prismaClient } from '../../prisma/prisma.js';
import { LoginInput, RegisterInput } from '../dtos/input/auth.input.js';
import { UserModel } from '../models/user.model.js';
import { comparePassword, hashPassword } from '../utils/hash.js';
import { signJwt } from '../utils/jwt.js';
import { InvalidCredentialsError } from './errors/invalid-credentials.js';
import { ResourceAlreadyExistError } from './errors/resource-already-esxists.js';

export class AuthService {
  async register(data: RegisterInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new ResourceAlreadyExistError('User');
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

  async login(data: LoginInput) {
    const existingUser = await prismaClient.user.findUnique({
      where: { email: data.email },
    });

    if (!existingUser) {
      throw new InvalidCredentialsError();
    }

    const compare = await comparePassword(data.password, existingUser.password);

    if (!compare) {
      throw new InvalidCredentialsError();
    }

    return this.generateTokens(existingUser);
  }

  generateTokens(user: UserModel) {
    const token = signJwt({ id: user.id, email: user.email }, '30m');
    const refreshToken = signJwt({ id: user.id, email: user.email }, '2d');

    return { token, refreshToken, user };
  }
}
