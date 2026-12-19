/**
 * Better Auth configuration and server-side session helpers.
 */

import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { getDb } from '@/infrastructure/database/client';
import { users } from '@/infrastructure/database/schema/01-users';

const db = getDb();

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: {
      user: users,
    },
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 12,
    maxPasswordLength: 128,
    autoSignIn: false,
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    expiresIn: 24 * 60 * 60,
  },
  socialProviders: {
    google: {
      clientId: process.env['GOOGLE_CLIENT_ID'] ?? '',
      clientSecret: process.env['GOOGLE_CLIENT_SECRET'] ?? '',
    },
    github: {
      clientId: process.env['GITHUB_CLIENT_ID'] ?? '',
      clientSecret: process.env['GITHUB_CLIENT_SECRET'] ?? '',
    },
  },
  advanced: {
    useSecureCookies: process.env['NODE_ENV'] === 'production',
    cookiePrefix: 'am_',
    crossSubDomainCookies: {
      enabled: true,
    },
  },
  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
  },
});

/**
 * Convenience type for the authenticated user shape returned by Better Auth.
 */
export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
  verificationLevel: string;
  emailVerified: boolean;
  image?: string;
};

export async function requireAuth(req?: Request): Promise<AuthUser> {
  // Create headers from the incoming request, or from cookies in server components
  const headers = new Headers();
  if (req) {
    const reqHeaders = req.headers;
    for (const [key, value] of reqHeaders.entries()) {
      headers.set(key, value);
    }
  }
  const session = await auth.api.getSession({ headers });
  if (!session?.user) {
    throw new Error('UNAUTHENTICATED');
  }
  return session.user as unknown as AuthUser;
}

export async function requireRole(...allowedRoles: string[]): Promise<AuthUser> {
  const user = await requireAuth();
  if (!allowedRoles.includes(user.role)) {
    throw new Error('FORBIDDEN');
  }
  return user;
}
