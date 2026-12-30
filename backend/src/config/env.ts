export const env = {
  port: Number(process.env['PORT'] ?? 3000),
  nodeEnv: process.env['NODE_ENV'] ?? 'development',
  corsOrigin: process.env['CORS_ORIGIN'] ?? 'http://localhost:4200',
  databaseUrl: process.env['DATABASE_URL'] ?? '',
  betterAuthSecret:
    process.env['BETTER_AUTH_SECRET'] ?? 'dev-only-change-me-in-production-32chars',
  betterAuthUrl: process.env['BETTER_AUTH_URL'] ?? 'http://localhost:3000',
} as const;
