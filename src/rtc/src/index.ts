import express, { type Express, type Request, type Response } from 'express';
import { RTC_HOST, RTC_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.listen(RTC_PORT, RTC_HOST, () => {
  console.log(`RTC listening on port ${RTC_HOST}:${RTC_PORT}`);
});
