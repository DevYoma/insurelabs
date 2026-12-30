import { eq } from 'drizzle-orm';
import { db } from '../../db';
import {
  appUsers,
  customerProfiles,
  roles,
  userRoles,
  wallets,
  type RoleName,
} from '../../db/schema';
import type { WalletSummary } from './types';

function requireDb() {
  if (!db) {
    throw new Error('Database connection is not configured.');
  }
  return db;
}

export const authRepository = {
  async findAppUserByAuthUserId(authUserId: string) {
    const database = requireDb();
    const [row] = await database
      .select()
      .from(appUsers)
      .where(eq(appUsers.authUserId, authUserId))
      .limit(1);
    return row ?? null;
  },

  async createAppUser(input: {
    authUserId: string;
    email: string;
    fullName: string;
    phoneNumber?: string | null;
  }) {
    const database = requireDb();
    const [created] = await database
      .insert(appUsers)
      .values({
        authUserId: input.authUserId,
        email: input.email,
        fullName: input.fullName,
        phoneNumber: input.phoneNumber ?? null,
        accountStatus: 'active',
      })
      .onConflictDoNothing({ target: appUsers.authUserId })
      .returning();

    if (created) return created;
    return this.findAppUserByAuthUserId(input.authUserId);
  },

  async updateAppUserPhone(appUserId: string, phoneNumber: string) {
    const database = requireDb();
    const [updated] = await database
      .update(appUsers)
      .set({ phoneNumber })
      .where(eq(appUsers.id, appUserId))
      .returning();
    return updated ?? null;
  },

  async findRoleByName(name: RoleName) {
    const database = requireDb();
    const [role] = await database
      .select()
      .from(roles)
      .where(eq(roles.name, name))
      .limit(1);
    return role ?? null;
  },

  async assignRole(userId: string, roleId: string) {
    const database = requireDb();
    await database
      .insert(userRoles)
      .values({ userId, roleId })
      .onConflictDoNothing({ target: [userRoles.userId, userRoles.roleId] });
  },

  async createCustomerProfile(userId: string) {
    const database = requireDb();
    await database
      .insert(customerProfiles)
      .values({ userId })
      .onConflictDoNothing({ target: customerProfiles.userId });
  },

  async createCustomerWallet(userId: string) {
    const database = requireDb();
    await database
      .insert(wallets)
      .values({
        customerUserId: userId,
        balance: '0.00',
        currency: 'NGN',
        status: 'active',
      })
      .onConflictDoNothing({ target: wallets.customerUserId });
  },

  async findWalletByCustomerUserId(userId: string): Promise<WalletSummary | null> {
    const database = requireDb();
    const [wallet] = await database
      .select({
        id: wallets.id,
        balance: wallets.balance,
        currency: wallets.currency,
        status: wallets.status,
      })
      .from(wallets)
      .where(eq(wallets.customerUserId, userId))
      .limit(1);
    return wallet ?? null;
  },

  async findRolesByUserId(userId: string): Promise<RoleName[]> {
    const database = requireDb();
    const rows = await database
      .select({ name: roles.name })
      .from(userRoles)
      .innerJoin(roles, eq(userRoles.roleId, roles.id))
      .where(eq(userRoles.userId, userId));
    return rows.map((r) => r.name as RoleName);
  },
};
