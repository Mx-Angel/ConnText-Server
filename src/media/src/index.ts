import express, { type Express, type Request, type Response } from 'express';
import { MEDIA_BIND_HOST, MEDIA_PORT } from '@conntext/shared/constants';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/media/health', (req: Request, res: Response) => {
  let healthPlaceholder = {
    "service_name": "Media",
    "latency_ms": 3,
    "message": "This is a placeholder value"
  };

  res.status(200).json(healthPlaceholder);
})

app.listen(MEDIA_PORT, MEDIA_BIND_HOST, () => {
  console.log(`Media listening on port ${MEDIA_BIND_HOST}:${MEDIA_PORT}`);
});
