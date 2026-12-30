import { eq } from 'drizzle-orm';
import { db } from '../db';
import { appUsers, roles, userRoles, type RoleName } from '../db/schema';
import { auth } from '../modules/auth/auth.config';

export interface AuthContext {
  authUserId: string;
  sessionId: string;
  appUser: {
    id: string;
    email: string;
    fullName: string;
    phoneNumber: string | null;
    accountStatus: string;
  };
  roles: RoleName[];
}

export async function getAuthContext(headers: Headers): Promise<AuthContext | null> {
  if (!db) {
    return null;
  }

  const sessionData = await auth.api.getSession({ headers });
  if (!sessionData?.user || !sessionData.session) {
    return null;
  }

  const [appUser] = await db
    .select({
      id: appUsers.id,
      email: appUsers.email,
      fullName: appUsers.fullName,
      phoneNumber: appUsers.phoneNumber,
      accountStatus: appUsers.accountStatus,
    })
    .from(appUsers)
    .where(eq(appUsers.authUserId, sessionData.user.id))
    .limit(1);

  if (!appUser || appUser.accountStatus !== 'active') {
    return null;
  }

  const assignedRoles = await db
    .select({ name: roles.name })
    .from(userRoles)
    .innerJoin(roles, eq(userRoles.roleId, roles.id))
    .where(eq(userRoles.userId, appUser.id));

  return {
    authUserId: sessionData.user.id,
    sessionId: sessionData.session.id,
    appUser,
    roles: assignedRoles.map((r) => r.name as RoleName),
  };
}

export function hasRole(userRolesList: RoleName[], allowedRoles: RoleName[]): boolean {
  return userRolesList.some((role) => allowedRoles.includes(role));
}
