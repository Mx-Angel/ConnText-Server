import * as fs from 'fs';
import { connectionPool } from '@conntext/shared/database';

const client = await connectionPool.connect();

async function migrateDB(): Promise<void> {
  try {
    const serverDetailsScript = fs.readFileSync('./src/db/migrations/001_server_details_schema.sql', 'utf-8');
    const communicationScript = fs.readFileSync('./src/db/migrations/002_communication_schema.sql', 'utf-8');
    const auditScript = fs.readFileSync('./src/db/migrations/003_audit_schema.sql', 'utf-8');

    await client.query('BEGIN');
    await client.query(serverDetailsScript);
    await client.query(communicationScript);
    await client.query(auditScript);
    await client.query('COMMIT');
  } catch (error) {
    console.error('Error during migration:', error);
    await client.query('ROLLBACK');
  } finally {
    client.release();
    await connectionPool.end();
  }
}

migrateDB().catch((error) => {
  console.error('Migration failed:', error);
  process.exit(1);
});
