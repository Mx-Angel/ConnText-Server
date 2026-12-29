import express, { type Express, type Request, type Response } from 'express';
import { GATEWAY_HOST, GATEWAY_PORT, AUDIT_PORT, AUTH_PORT, MEDIA_PORT, MESSAGING_PORT, NOTIFICATION_PORT, RTC_PORT, SERVER_MANAGEMENT_PORT, SOCIAL_PORT } from '@conntext/shared/constants';
import { type healthCheckResponse } from '@conntext/shared/types';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/gateway/health', (req: Request, res: Response) => {
  const serviceUrls = [
    `http://audit:${AUDIT_PORT}/audit/health`,
    `http://auth:${AUTH_PORT}/auth/health`,
    `http://media:${MEDIA_PORT}/media/health`,
    `http://messaging:${MESSAGING_PORT}/messaging/health`,
    `http://notification:${NOTIFICATION_PORT}/notification/health`,
    `http://rtc:${RTC_PORT}/rtc/health`,
    `http://server-management:${SERVER_MANAGEMENT_PORT}/server/health`,
    `http://social:${SOCIAL_PORT}/social/health`
  ];

  // Get data from all services
  const results = serviceUrls.map((url) => getServiceHealth(url).then(res => console.log(res)));
  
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

async function getServiceHealth(serviceUrl: string): Promise<healthCheckResponse | null> {
  try {
    const response = await fetch(serviceUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    return (await response.json()) as healthCheckResponse;
  } catch (error) {
    console.error(`An error occured: ${error instanceof Error ? error.cause : String(error)}`);
    return null;
  }
}