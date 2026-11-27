import {
  ApolloClient,
  ApolloLink,
  HttpLink,
  InMemoryCache,
} from '@apollo/client';
import { CombinedGraphQLErrors } from '@apollo/client/errors';
import { SetContextLink } from '@apollo/client/link/context';
import { ErrorLink } from '@apollo/client/link/error';
import { from, switchMap } from 'rxjs';

import { useAuthStore } from '@/stores/auth';

const httpLink = new HttpLink({
  uri: import.meta.env.VITE_BACKEND_URL,
  credentials: 'include',
});

const authLink = new SetContextLink(prevContext => {
  const { token, sessionVersion } = useAuthStore.getState();

  return {
    sentAccessToken: token,
    sentSessionVersion: sessionVersion,
    headers: {
      ...prevContext.headers,
      Authorization: token ? `Bearer ${token}` : '',
    },
  };
});

const errorLink = new ErrorLink(({ error, operation, forward }) => {
  if (
    !CombinedGraphQLErrors.is(error) ||
    !error.errors.some(item => item.extensions?.code === 'UNAUTHENTICATED')
  ) {
    return;
  }

  const { sentAccessToken, sentSessionVersion, skipAuthRefresh } =
    operation.getContext();
  const auth = useAuthStore.getState();

  if (
    skipAuthRefresh ||
    !sentAccessToken ||
    auth.logoutPending ||
    auth.sessionVersion !== sentSessionVersion
  ) {
    return;
  }

  // Another request may already have refreshed this session.
  const refreshed =
    auth.token === sentAccessToken ? auth.refreshSession() : Promise.resolve();

  return from(refreshed).pipe(
    switchMap(() => {
      const current = useAuthStore.getState();

      if (
        current.logoutPending ||
        current.sessionVersion !== sentSessionVersion
      ) {
        throw new Error('The session changed before the request could retry.');
      }

      return forward(operation);
    })
  );
});

export const apolloClient = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
});
