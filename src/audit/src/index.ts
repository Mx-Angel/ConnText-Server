import express, { type Express, type Request, type Response } from 'express';
import { type HealthCheckServiceResponse, HealthCheckStatus } from '@conntext/shared/types';
import { AUDIT_BIND_HOST, AUDIT_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/audit/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Audit",
    "status": HealthCheckStatus.PASS,
    "message": "This is a placeholder value"
  } as HealthCheckServiceResponse;

  res.status(200).json(healthPlaceholder);
})

app.listen(AUDIT_PORT, AUDIT_BIND_HOST, () => {
  console.log(`Audit listening on port ${AUDIT_BIND_HOST}:${AUDIT_PORT}`);
});
