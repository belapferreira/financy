import 'reflect-metadata';
import 'dotenv/config';

import { ApolloServer } from '@apollo/server';
import { unwrapResolverError } from '@apollo/server/errors';
import { expressMiddleware } from '@as-integrations/express5';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import { buildSchema } from 'type-graphql';

import { buildContext } from './graphql/context/index.js';
import { AuthResolver } from './resolvers/auth.resolver.js';
import { CategoryResolver } from './resolvers/category.resolver.js';
import { TransactionResolver } from './resolvers/transaction.resolver.js';
import { UserResolver } from './resolvers/user.resolver.js';
import { AppError } from './services/errors/app-errors.js';
import { parseOrigins } from './utils/parse-origins.js';

async function bootstrap() {
  const app = express();

  const schema = await buildSchema({
    resolvers: [
      AuthResolver,
      UserResolver,
      TransactionResolver,
      CategoryResolver,
    ],
    validate: false,
    emitSchemaFile: './schema.graphql',
  });

  const server = new ApolloServer({
    schema,
    formatError(formattedError, error) {
      const originalError = unwrapResolverError(error);

      if (originalError instanceof AppError) {
        return {
          ...formattedError,
          message: originalError.message,
          extensions: {
            code: originalError.code,
            name: originalError.name,
          },
        };
      }

      return formattedError;
    },
  });

  await server.start();

  app.use(
    '/graphql',
    cors({
      origin: parseOrigins(process.env.CORS_ORIGINS),
      credentials: true,
    }),
    cookieParser(),
    express.json(),
    expressMiddleware(server, {
      context: buildContext,
    })
  );

  app.listen(4000, () => {
    console.log('Server is running on http://localhost:4000/graphql');
  });
}

bootstrap();
