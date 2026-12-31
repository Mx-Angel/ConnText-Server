import express, { type Express, type Request, type Response } from 'express';
import { MESSAGING_BIND_HOST, MESSAGING_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/messaging/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Messaging",
    "latency_ms": 3,
    "message": "This is a placeholder value"
  };

  res.status(200).json(healthPlaceholder);
})

app.listen(MESSAGING_PORT, MESSAGING_BIND_HOST, () => {
  console.log(`Messaging listening on port ${MESSAGING_BIND_HOST}:${MESSAGING_PORT}`);
});
