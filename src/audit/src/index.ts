import express, { type Express, type Request, type Response } from 'express';
import { AUDIT_HOST, AUDIT_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(AUDIT_PORT, AUDIT_HOST, () => {
  console.log(`Audit listening on port ${AUDIT_HOST}:${AUDIT_PORT}`);
});
