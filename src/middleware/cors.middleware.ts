import {MiddlewareContext, Request, Response} from '@loopback/rest';

export async function corsMiddleware(
  ctx: MiddlewareContext,
  next: () => Promise<void>,
) {
  const request: Request = ctx.request;
  const response: Response = ctx.response;

  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader(
    'Access-Control-Allow-Methods',
    'GET,HEAD,PUT,PATCH,POST,DELETE',
  );
  response.setHeader(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization',
  );

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    response.status(204).send();
    return;
  }

  await next();
}
