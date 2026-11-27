import { createHash, randomBytes } from 'node:crypto';

import { prismaClient } from '../../prisma/prisma.js';
import { LoginInput, RegisterInput } from '../dtos/input/auth.input.js';
import { UserModel } from '../models/user.model.js';
import { comparePassword, hashPassword } from '../utils/hash.js';
import { signJwt } from '../utils/jwt.js';
import { AppError } from './errors/app-errors.js';
import { InvalidCredentialsError } from './errors/invalid-credentials.js';
import { ResourceAlreadyExistError } from './errors/resource-already-esxists.js';

const createRefreshToken = () => randomBytes(32).toString('base64url');

const hashRefreshToken = (token: string) =>
  createHash('sha256').update(token).digest('hex');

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

  async generateTokens(user: UserModel) {
    const token = signJwt(
      { id: user.id, email: user.email, type: 'access' },
      '30m'
    );

    const refreshToken = createRefreshToken();
    const expiresAt = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);

    await prismaClient.authSession.create({
      data: {
        userId: user.id,
        expiresAt,
        tokens: {
          create: {
            tokenHash: hashRefreshToken(refreshToken),
          },
        },
      },
    });

    return { token, refreshToken, refreshExpiresAt: expiresAt, user };
  }

  async refreshSession(rawRefreshToken: string) {
    if (!rawRefreshToken) {
      throw new AppError(
        'Refresh session is invalid or expired.',
        'UNAUTHENTICATED'
      );
    }

    const tokenHash = hashRefreshToken(rawRefreshToken);

    const result = await prismaClient.$transaction(async tx => {
      // 1. Find the token, its session, and the associated user.
      const storedToken = await tx.refreshToken.findUnique({
        where: { tokenHash },
        include: {
          session: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  createdAt: true,
                },
              },
            },
          },
        },
      });

      if (!storedToken) {
        return null;
      }

      const { session } = storedToken;
      const now = new Date();

      // 2. Reject expired or revoked sessions.
      if (
        session.revokedAt !== null ||
        session.expiresAt.getTime() <= now.getTime()
      ) {
        return null;
      }

      // 3. Consume the token, but only if it hasn't been used.
      const consumed = await tx.refreshToken.updateMany({
        where: {
          id: storedToken.id,
          usedAt: null,
        },
        data: {
          usedAt: now,
        },
      });

      // 4. A previously consumed token indicates reuse.
      if (consumed.count !== 1) {
        await tx.authSession.update({
          where: { id: session.id },
          data: {
            revokedAt: now,
          },
        });

        // Return instead of throwing so revocation is committed.
        return null;
      }

      // 5. Create the replacement token in the SAME session.
      const refreshToken = createRefreshToken();

      await tx.refreshToken.create({
        data: {
          sessionId: session.id,
          tokenHash: hashRefreshToken(refreshToken),
        },
      });

      return {
        refreshToken,
        refreshExpiresAt: session.expiresAt,
        user: session.user,
      };
    });

    // 6. The transaction has finished before we reject the request.
    if (!result) {
      throw new AppError(
        'Refresh session is invalid or expired.',
        'UNAUTHENTICATED'
      );
    }

    // 7. Issue a new access JWT.
    const token = signJwt(
      {
        id: result.user.id,
        email: result.user.email,
        type: 'access',
      },
      '30m'
    );

    return {
      token,
      refreshToken: result.refreshToken,
      refreshExpiresAt: result.refreshExpiresAt,
      user: result.user,
    };
  }

  async logout(rawRefreshToken: string) {
    if (!rawRefreshToken) {
      throw new AppError('Refresh token is missing', 'UNAUTHENTICATED');
    }

    const tokenHash = hashRefreshToken(rawRefreshToken);

    await prismaClient.$transaction(async tx => {
      // 1. Find the token and its session.
      const storedToken = await tx.refreshToken.findUnique({
        where: { tokenHash },
        include: {
          session: true,
        },
      });

      if (!storedToken) {
        return null;
      }

      const { session } = storedToken;

      // 2. Revoke the session.
      await tx.authSession.update({
        where: { id: session.id },
        data: {
          revokedAt: new Date(),
        },
      });

      return true;
    });

    return true;
  }
}
