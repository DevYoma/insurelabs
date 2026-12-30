import type { AuthContext } from '../../middleware/auth.middleware';
import { authRepository } from './repository';
import type { CurrentUserPayload } from './types';

export const authService = {
  /**
   * Idempotently provisions all InsureLab domain records for a newly registered customer:
   * app_users -> customer role (user_roles) -> customer_profiles -> NGN 0.00 wallet.
   */
  async provisionCustomerAccount(input: {
    authUserId: string;
    email: string;
    fullName: string;
    phoneNumber?: string | null;
  }) {
    const appUser = await authRepository.createAppUser({
      authUserId: input.authUserId,
      email: input.email,
      fullName: input.fullName,
      phoneNumber: input.phoneNumber ?? null,
    });

    if (!appUser) {
      throw new Error('Failed to provision application user record.');
    }

    if (input.phoneNumber && !appUser.phoneNumber) {
      await authRepository.updateAppUserPhone(appUser.id, input.phoneNumber);
    }

    const customerRole = await authRepository.findRoleByName('customer');
    if (!customerRole) {
      throw new Error('Canonical "customer" role is missing. Run `bun run db:seed`.');
    }

    await authRepository.assignRole(appUser.id, customerRole.id);
    await authRepository.createCustomerProfile(appUser.id);
    await authRepository.createCustomerWallet(appUser.id);

    const [wallet, assignedRoles] = await Promise.all([
      authRepository.findWalletByCustomerUserId(appUser.id),
      authRepository.findRolesByUserId(appUser.id),
    ]);

    return {
      user: {
        id: appUser.id,
        email: appUser.email,
        fullName: appUser.fullName,
        phoneNumber: input.phoneNumber ?? appUser.phoneNumber,
        accountStatus: appUser.accountStatus,
      },
      roles: assignedRoles,
      wallet,
    } satisfies CurrentUserPayload;
  },

  async getCurrentUser(authContext: AuthContext): Promise<CurrentUserPayload> {
    const wallet = await authRepository.findWalletByCustomerUserId(authContext.appUser.id);

    return {
      user: authContext.appUser,
      roles: authContext.roles,
      wallet,
    };
  },
};
