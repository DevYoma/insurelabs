import { db } from './index';
import { roles } from './schema';

const INITIAL_ROLES = [
  {
    name: 'customer',
    description: 'Manages own vehicles, quotations, policies, wallet, and claims.',
  },
  {
    name: 'underwriter',
    description: 'Reviews flagged quotations and records underwriting decisions.',
  },
  {
    name: 'claims_officer',
    description: 'Reviews submitted claims, assesses eligibility, and records claim decisions.',
  },
  {
    name: 'administrator',
    description: 'Manages users, staff accounts, pricing configurations, and system oversight.',
  },
] as const;

async function seed() {
  if (!db) {
    console.error('ERROR: DATABASE_URL is not configured in backend/.env.');
    process.exit(1);
  }

  console.log('Seeding InsureLab roles...');

  await db
    .insert(roles)
    .values([...INITIAL_ROLES])
    .onConflictDoNothing({ target: roles.name });

  console.log('OK: Canonical roles seeded (customer, underwriter, claims_officer, administrator).');
}

seed()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('ERROR seeding roles:', error);
    process.exit(1);
  });
