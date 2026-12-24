import express, { type Express, type Request, type Response } from 'express';
import { AUTH_HOST, AUTH_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(AUTH_PORT, AUTH_HOST, () => {
  console.log(`Auth listening on port ${AUTH_HOST}:${AUTH_PORT}`);
});
