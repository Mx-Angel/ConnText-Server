import express, { type Express, type Request, type Response } from 'express';
import { type HealthCheckServiceResponse, HealthCheckStatus } from '@conntext/shared/types';
import { AUTH_BIND_HOST, AUTH_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/auth/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Auth",
    "status": HealthCheckStatus.PASS,
    "message": "This is a placeholder value"
  } as HealthCheckServiceResponse;

  res.status(200).json(healthPlaceholder);
})

app.listen(AUTH_PORT, AUTH_BIND_HOST, () => {
  console.log(`Auth listening on port ${AUTH_BIND_HOST}:${AUTH_PORT}`);
});
