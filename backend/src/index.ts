import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import { openapi } from '@elysiajs/openapi';
import { env } from './config/env';
import { fail, ok } from './common/response';
import { checkDatabaseConnection } from './db';
import { auth } from './modules/auth/auth.config';
import { authRoutes } from './modules/auth/routes';

const app = new Elysia({ prefix: '/api/v1' })
  .use(
    cors({
      origin: env.corsOrigin,
      credentials: true,
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  )
  .use(
    openapi({
      path: '/docs',
      documentation: {
        info: {
          title: 'InsureLab API',
          version: '1.0.0',
          description:
            'Simulated motor insurance management platform REST API (ElysiaJS + Drizzle ORM + Neon PostgreSQL).',
        },
        tags: [
          { name: 'System', description: 'API status and health checks' },
          { name: 'Auth', description: 'Authentication and session endpoints' },
        ],
      },
    })
  )
  .onError(({ code, error, set }) => {
    if (code === 'VALIDATION') {
      set.status = 400;
      return fail('VALIDATION_ERROR', 'Invalid request payload.');
    }

    if (code === 'NOT_FOUND') {
      set.status = 404;
      return fail('NOT_FOUND', 'The requested endpoint was not found.');
    }

    console.error('[API Error]', error);
    set.status = 500;
    return fail('INTERNAL_SERVER_ERROR', 'An unexpected error occurred.');
  })
  .use(authRoutes)
  .all('/auth/*', ({ request }) => auth.handler(request), {
    detail: { hide: true },
  })
  .get(
    '/',
    () => ok({ service: 'InsureLab API', version: 'v1' }, 'InsureLab API is running.'),
    {
      detail: {
        tags: ['System'],
        summary: 'API root info',
      },
    }
  )
  .get(
    '/health',
    async () => {
      const database = await checkDatabaseConnection();

      return ok(
        {
          status: database.connected ? 'ok' : 'degraded',
          service: 'InsureLab API',
          version: 'v1',
          timestamp: new Date().toISOString(),
          database,
        },
        database.connected
          ? 'API and database are healthy.'
          : 'API is running, but database is not connected.'
      );
    },
    {
      detail: {
        tags: ['System'],
        summary: 'Health and database connectivity check',
      },
    }
  );

if (!process.env['VERCEL']) {
  app.listen(env.port);
  console.log(
    `InsureLab API running at http://${app.server?.hostname}:${app.server?.port}/api/v1`
  );
  console.log(
    `API Docs available at http://${app.server?.hostname}:${app.server?.port}/api/v1/docs`
  );
}

export default app;
