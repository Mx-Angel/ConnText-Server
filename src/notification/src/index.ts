import express, { type Express, type Request, type Response } from 'express';
import { NOTIFICATION_BIND_HOST, NOTIFICATION_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/notification/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Notification",
    "latency_ms": 3,
    "message": "This is a placeholder value"
  };

  res.status(200).json(healthPlaceholder);
})

app.listen(NOTIFICATION_PORT, NOTIFICATION_BIND_HOST, () => {
  console.log(`Notification listening on port ${NOTIFICATION_BIND_HOST}:${NOTIFICATION_PORT}`);
});
