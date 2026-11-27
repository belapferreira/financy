import { ExpressContextFunctionArgument } from '@as-integrations/express5';

import { JwtPayload, verifyJwt } from '../../utils/jwt.js';

export interface GraphqlContext {
  user?: string;
  token?: string;
  req: ExpressContextFunctionArgument['req'];
  res: ExpressContextFunctionArgument['res'];
}

const BEARER_PREFIX = 'Bearer ';

export const buildContext = async ({
  req,
  res,
}: ExpressContextFunctionArgument): Promise<GraphqlContext> => {
  const authHeader = req.headers.authorization || '';
  let user: string | undefined;
  let token: string | undefined;

  if (authHeader.startsWith(BEARER_PREFIX)) {
    token = authHeader.substring(BEARER_PREFIX.length);

    try {
      const payload = verifyJwt(token) as JwtPayload;

      if (payload.type === 'access' && typeof payload.id === 'string') {
        user = payload.id;
      }
    } catch (error) {
      console.error('Error verifying JWT:', error);
    }

    return { user, token, req, res };
  } else {
    return { req, res };
  }
};
