export type RoleName = 'customer' | 'underwriter' | 'claims_officer' | 'administrator';

export interface AppUser {
  id: string;
  email: string;
  fullName: string;
  phoneNumber: string | null;
  accountStatus: string;
}

export interface WalletSummary {
  id: string;
  balance: string;
  currency: string;
  status: string;
}

export interface CurrentUserPayload {
  user: AppUser;
  roles: RoleName[];
  wallet: WalletSummary | null;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
