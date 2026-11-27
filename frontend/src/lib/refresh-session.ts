import type { User } from '@/@types';

export interface SessionData {
  token: string;
  user: User;
}

interface RefreshResponse {
  data?: {
    refreshSession?: SessionData | null;
  };
  errors?: Array<{
    message: string;
    extensions?: {
      code?: string;
    };
  }>;
}

export class InvalidSessionError extends Error {}

export async function requestSessionRefresh(): Promise<SessionData> {
  const response = await fetch(import.meta.env.VITE_BACKEND_URL, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `
        mutation RefreshSession {
          refreshSession {
            token
            user {
              id
              name
              email
            }
          }
        }
      `,
    }),
  });

  if (response.status === 401) {
    throw new InvalidSessionError('Session is invalid or expired.');
  }

  if (!response.ok) {
    throw new Error('Unable to contact the authentication server.');
  }

  const body: RefreshResponse = await response.json();

  const invalidSession = body.errors?.some(
    error => error.extensions?.code === 'UNAUTHENTICATED'
  );

  if (invalidSession) {
    throw new InvalidSessionError('Session is invalid or expired.');
  }

  if (body.errors?.length || !body.data?.refreshSession) {
    throw new Error('Unable to restore the session.');
  }

  return body.data.refreshSession;
}
