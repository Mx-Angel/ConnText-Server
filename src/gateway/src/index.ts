import express, { type Express, type Request, type Response } from 'express';
import { GATEWAY_HOST, GATEWAY_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/gateway/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Gateway",
    "latency_ms": 3,
    "message": "This is a placeholder value"
  };

  res.status(200).json(healthPlaceholder);
})

app.listen(GATEWAY_PORT, GATEWAY_HOST, () => {
  console.log(`Gateway listening on port ${GATEWAY_HOST}:${GATEWAY_PORT}`);
});
