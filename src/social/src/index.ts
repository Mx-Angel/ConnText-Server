import express, { type Express, type Request, type Response } from 'express';
import { type HealthCheckServiceResponse, HealthCheckStatus } from '@conntext/shared/types';
import { SOCIAL_BIND_HOST, SOCIAL_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/social/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Social",
    "status": HealthCheckStatus.PASS,
    "message": "This is a placeholder value"
  } as HealthCheckServiceResponse;

  res.status(200).json(healthPlaceholder);
})

app.listen(SOCIAL_PORT, SOCIAL_BIND_HOST, () => {
  console.log(`Social listening on port ${SOCIAL_BIND_HOST}:${SOCIAL_PORT}`);
});
