import express, { type Express, type Request, type Response } from 'express';
import { type HealthCheckServiceResponse, HealthCheckStatus } from '@conntext/shared/types';
import { SYSTEM_MANAGEMENT_BIND_HOST, SYSTEM_MANAGEMENT_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/system/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "System Management",
    "status": HealthCheckStatus.PASS,
    "message": "This is a placeholder value"
  } as HealthCheckServiceResponse;

  res.status(200).json(healthPlaceholder);
})

app.listen(SYSTEM_MANAGEMENT_PORT, SYSTEM_MANAGEMENT_BIND_HOST, () => {
  console.log(`System Management listening on port ${SYSTEM_MANAGEMENT_BIND_HOST}:${SYSTEM_MANAGEMENT_PORT}`);
});
