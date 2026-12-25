import express, { type Express, type Request, type Response } from 'express';
import { SOCIAL_HOST, SOCIAL_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(SOCIAL_PORT, SOCIAL_HOST, () => {
  console.log(`Social listening on port ${SOCIAL_HOST}:${SOCIAL_PORT}`);
});
