import { MiddlewareFn } from 'type-graphql';

import { GraphqlContext } from '../graphql/context/index.js';
import { AppError } from '../services/errors/app-errors.js';

export const IsAuth: MiddlewareFn<GraphqlContext> = async (
  { context },
  next
) => {
  if (!context.user) {
    throw new AppError('User not authenticated', 'UNAUTHENTICATED');
  }

  return next();
};
