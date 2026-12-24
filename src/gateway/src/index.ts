import express, { type Express, type Request, type Response } from 'express';
import { GATEWAY_HOST, GATEWAY_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(GATEWAY_PORT, GATEWAY_HOST, () => {
  console.log(`Gateway listening on port ${GATEWAY_HOST}:${GATEWAY_PORT}`);
});
