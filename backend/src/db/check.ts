import { checkDatabaseConnection } from './index';

const result = await checkDatabaseConnection();
console.log(result.connected ? `OK: ${result.message}` : `ERROR: ${result.message}`);
process.exit(result.connected ? 0 : 1);
``