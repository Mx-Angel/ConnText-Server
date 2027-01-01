import express, { type Express, type Request, type Response } from 'express';
import { type HealthCheckServiceResponse, HealthCheckStatus } from '@conntext/shared/types';
import { MESSAGING_BIND_HOST, MESSAGING_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/messaging/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Messaging",
    "status": HealthCheckStatus.PASS,
    "message": "This is a placeholder value"
  } as HealthCheckServiceResponse;

  res.status(200).json(healthPlaceholder);
})

app.listen(MESSAGING_PORT, MESSAGING_BIND_HOST, () => {
  console.log(`Messaging listening on port ${MESSAGING_BIND_HOST}:${MESSAGING_PORT}`);
});
