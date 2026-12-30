import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '../../db';
import * as schema from '../../db/schema';
import { env } from '../../config/env';
import { authService } from './service';

if (!db) {
  throw new Error('DATABASE_URL must be configured before initializing Better Auth.');
}

const isProduction = env.nodeEnv === 'production';

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
  }),
  secret: env.betterAuthSecret,
  baseURL: env.betterAuthUrl,
  basePath: '/api/v1/auth',
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    async sendResetPassword({ user, url }) {
      // Phase 8 will deliver this via Brevo; log safely in local development for now.
      if (!isProduction) {
        console.log(`[Password Reset - Dev] ${user.email}: ${url}`);
      }
    },
  },
  databaseHooks: {
    user: {
      create: {
        after: async (createdUser) => {
          // Safety net: ensures every public Better Auth signup always gets InsureLab domain records + wallet.
          await authService.provisionCustomerAccount({
            authUserId: createdUser.id,
            email: createdUser.email,
            fullName: createdUser.name,
          });
        },
      },
    },
  },
  trustedOrigins: [env.corsOrigin],
  advanced: {
    defaultCookieAttributes: {
      sameSite: isProduction ? 'none' : 'lax',
      secure: isProduction,
      httpOnly: true,
    },
  },
});
