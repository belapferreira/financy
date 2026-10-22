import 'reflect-metadata';

import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import express from 'express';
import { buildSchema } from 'type-graphql';

import { buildContext } from './graphql/context/index.js';
import { AuthResolver } from './resolvers/auth.resolver.js';
import { CategoryResolver } from './resolvers/category.resolver.js';
import { TransactionResolver } from './resolvers/transaction.resolver.js';
import { UserResolver } from './resolvers/user.resolver.js';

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
  });

  await server.start();

  app.use(
    '/graphql',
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
