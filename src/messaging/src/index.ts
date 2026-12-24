import express, { type Express, type Request, type Response } from 'express';
import { MESSAGING_HOST, MESSAGING_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(MESSAGING_PORT, MESSAGING_HOST, () => {
  console.log(`Messaging listening on port ${MESSAGING_HOST}:${MESSAGING_PORT}`);
});
