import { sql } from 'drizzle-orm';
import { pgTable, uuid, numeric, varchar, timestamp, index, check } from 'drizzle-orm/pg-core';
import { appUsers } from './users';

export const WALLET_STATUSES = ['active', 'suspended'] as const;
export type WalletStatus = (typeof WALLET_STATUSES)[number];

export const wallets = pgTable(
  'wallets',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    customerUserId: uuid('customer_user_id')
      .notNull()
      .unique()
      .references(() => appUsers.id, { onDelete: 'cascade' }),
    balance: numeric('balance', { precision: 18, scale: 2 }).default('0.00').notNull(),
    currency: varchar('currency', { length: 3 }).default('NGN').notNull(),
    status: varchar('status', { length: 20 }).default('active').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    index('wallets_customer_user_id_idx').on(table.customerUserId),
    check('wallets_balance_non_negative_check', sql`${table.balance} >= 0`),
    check('wallets_status_check', sql`${table.status} IN ('active', 'suspended')`),
  ]
);
