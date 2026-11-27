import { Arg, Ctx, Mutation, Resolver } from 'type-graphql';

import { LoginInput, RegisterInput } from '../dtos/input/auth.input.js';
import { LoginOutput, RegisterOutput } from '../dtos/output/auth.output.js';
import { GraphqlContext } from '../graphql/context/index.js';
import { AuthService } from '../services/auth.service.js';
import { AppError } from '../services/errors/app-errors.js';

@Resolver()
export class AuthResolver {
  private authService = new AuthService();

  private setRefreshCookie(
    context: GraphqlContext,
    refreshToken: string,
    expiresAt: Date
  ) {
    context.res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/graphql',
      expires: expiresAt,
    });
  }

  @Mutation(() => RegisterOutput)
  async register(
    @Arg('data', () => RegisterInput) data: RegisterInput,
    @Ctx() context: GraphqlContext
  ): Promise<RegisterOutput> {
    const result = await this.authService.register(data);

    this.setRefreshCookie(
      context,
      result.refreshToken,
      result.refreshExpiresAt
    );

    return {
      token: result.token,
      user: result.user,
    };
  }

  @Mutation(() => LoginOutput)
  async login(
    @Arg('data', () => LoginInput) data: LoginInput,
    @Ctx() context: GraphqlContext
  ): Promise<LoginOutput> {
    const result = await this.authService.login(data);

    this.setRefreshCookie(
      context,
      result.refreshToken,
      result.refreshExpiresAt
    );

    return {
      token: result.token,
      user: result.user,
    };
  }

  @Mutation(() => LoginOutput)
  async refreshSession(@Ctx() context: GraphqlContext): Promise<LoginOutput> {
    const rawRefreshToken = context.req.cookies['refreshToken'];

    if (!rawRefreshToken) {
      throw new AppError('Refresh token is missing', 'UNAUTHENTICATED');
    }

    const result = await this.authService.refreshSession(rawRefreshToken);

    this.setRefreshCookie(
      context,
      result.refreshToken,
      result.refreshExpiresAt
    );

    return {
      token: result.token,
      user: result.user,
    };
  }

  @Mutation(() => Boolean)
  async logout(@Ctx() context: GraphqlContext): Promise<boolean> {
    const rawRefreshToken = context.req.cookies['refreshToken'];

    if (typeof rawRefreshToken === 'string' && rawRefreshToken.length > 0) {
      await this.authService.logout(rawRefreshToken);
    }

    context.res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/graphql',
    });

    return true;
  }
}
