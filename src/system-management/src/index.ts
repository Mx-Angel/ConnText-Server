import express, { type Express, type Request, type Response } from 'express';
import { SYSTEM_MANAGEMENT_HOST, SYSTEM_MANAGEMENT_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(SYSTEM_MANAGEMENT_PORT, SYSTEM_MANAGEMENT_HOST, () => {
  console.log(`System Management listening on port ${SYSTEM_MANAGEMENT_HOST}:${SYSTEM_MANAGEMENT_PORT}`);
});
