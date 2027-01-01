import express, { type Express, type Request, type Response } from 'express';
import { type HealthCheckServiceResponse, HealthCheckStatus } from '@conntext/shared/types';
import { SERVER_MANAGEMENT_BIND_HOST, SERVER_MANAGEMENT_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/server/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Server Management",
    "status": HealthCheckStatus.PASS,
    "message": "This is a placeholder value"
  } as HealthCheckServiceResponse;

  res.status(200).json(healthPlaceholder);
})

app.listen(SERVER_MANAGEMENT_PORT, SERVER_MANAGEMENT_BIND_HOST, () => {
  console.log(`Server Management listening on port ${SERVER_MANAGEMENT_BIND_HOST}:${SERVER_MANAGEMENT_PORT}`);
});
