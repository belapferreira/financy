import { createParameterDecorator, ResolverData } from 'type-graphql';

import { prismaClient } from '../../../prisma/prisma.js';
import { UserModel } from '../../models/user.model.js';
import { GraphqlContext } from '../context/index.js';

export const GraphqlUser = () => {
  return createParameterDecorator(
    async ({
      context,
    }: ResolverData<GraphqlContext>): Promise<UserModel | null> => {
      if (!context || !context.user) {
        return null;
      }

      try {
        const user = await prismaClient.user.findUnique({
          where: { id: context.user },
        });

        if (!user) {
          throw new Error('User not found');
        }

        return user;
      } catch (error) {
        console.error('Error fetching user:', error);
        return null;
      }
    }
  );
};
