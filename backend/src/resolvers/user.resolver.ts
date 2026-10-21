import { Arg, Query, Resolver, UseMiddleware } from 'type-graphql';

import { IsAuth } from '../middleware/auth.middleware.js';
import { UserModel } from '../models/user.model.js';
import { UserService } from '../services/user.service.js';

@Resolver(() => UserModel)
@UseMiddleware(IsAuth)
export class UserResolver {
  private userService = new UserService();

  @Query(() => UserModel)
  async getUser(
    @Arg('id', () => String) id: string
  ): Promise<UserModel | null> {
    return this.userService.findUserById(id);
  }
}
