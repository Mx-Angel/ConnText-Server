import { Pool, Client } from 'pg';
import { DB_PASS, DB_USER, DB_PORT, DB_NAME, DB_CONNECTION_HOST, DB_BIND_HOST } from './constants.ts';

export const connectionPool: Pool = new Pool({
  host: DB_CONNECTION_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASS,
  database: DB_NAME,
});

export const initialiseClient: Client = new Client ({
  host: DB_BIND_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASS,
  database: DB_NAME,
});
