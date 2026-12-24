import express, { type Express, type Request, type Response } from 'express';
import { NOTIFICATION_HOST, NOTIFICATION_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(NOTIFICATION_PORT, NOTIFICATION_HOST, () => {
  console.log(`Notification listening on port ${NOTIFICATION_HOST}:${NOTIFICATION_PORT}`);
});
