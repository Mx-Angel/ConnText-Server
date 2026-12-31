import express, { type Express, type Request, type Response } from 'express';
import { RTC_BIND_HOST, RTC_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/rtc/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Real Time Communication",
    "latency_ms": 3,
    "message": "This is a placeholder value"
  };

  res.status(200).json(healthPlaceholder);
})

app.listen(RTC_PORT, RTC_BIND_HOST, () => {
  console.log(`RTC listening on port ${RTC_BIND_HOST}:${RTC_PORT}`);
});
