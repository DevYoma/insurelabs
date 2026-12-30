import type { RoleName } from '../../db/schema';

export interface RegisterCustomerInput {
  fullName: string;
  email: string;
  phoneNumber?: string;
  password: string;
}

export interface WalletSummary {
  id: string;
  balance: string;
  currency: string;
  status: string;
}

export interface CurrentUserPayload {
  user: {
    id: string;
    email: string;
    fullName: string;
    phoneNumber: string | null;
    accountStatus: string;
  };
  roles: RoleName[];
  wallet: WalletSummary | null;
}
