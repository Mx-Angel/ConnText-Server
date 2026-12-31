import express, { type Express, type Request, type Response } from 'express';
import { GATEWAY_BIND_HOST, GATEWAY_PORT, SERVICE_URLS } from '@conntext/shared/constants';
import { connectionPool } from '@conntext/shared/database';
import { type HealthCheckResponse, type HealthCheckResponseAll } from '@conntext/shared/types';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

app.get('/gateway/health', async (req: Request, res: Response) => {
  try {
    // Get data from all services
    const results: HealthCheckResponse[] = await Promise.all(SERVICE_URLS.map((url) => getServiceHealth(url)));
    results.push(await getDbHealth());

    let healthResponse: HealthCheckResponseAll = {
      status: 'pass',
      services: {}
    };

    for (const result of results) {
      if (result.latency_ms === -1) {
        healthResponse.status = 'fail';
      } // TODO: Add logic to set status to 'warn' if latency is out of a certain threshold (try env var maybe?)
      healthResponse.services[result.service_name] = {
        latency_ms: result.latency_ms,
        message: result.message
      };
    }

    res.status(200).json(healthResponse);
  } catch (error: unknown) {
    console.error(`An error occured: ${error instanceof Error ? error.message : String(error)}`);
    res.status(500).json({ status: 'fail', message: 'Internal Server Error' });
  }
});

app.listen(GATEWAY_PORT, GATEWAY_BIND_HOST, () => {
  console.log(`Gateway listening on port ${GATEWAY_BIND_HOST}:${GATEWAY_PORT}`);
});

async function getDbHealth(): Promise<HealthCheckResponse> {
  const client = await connectionPool.connect();
  try {
    const start = Date.now();
    await client.query('SELECT 1');
    return { service_name: 'db', latency_ms: Date.now() - start, message: 'This is a placeholder value' } as HealthCheckResponse;
  } catch (e) {
    console.error(`An error occured whilst testing the database: ${e instanceof Error ? e.message : String(e)}`);
    return { service_name: 'db', latency_ms: -1, message: 'Failed health check' };
  } finally {
    client.release();
  }
}

async function getServiceHealth(serviceUrl: string): Promise<HealthCheckResponse> {
  try {
    const response = await fetch(serviceUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    return (await response.json()) as HealthCheckResponse;
  } catch (error: unknown) {
    console.error(`An error occured: ${error instanceof Error ? error.message : String(error)}`);
    return ({
      service_name: serviceUrl.match(/\/\/([^:]*):/)?.[1],
      latency_ms: -1,
      message: "Failed health check"
    }) as HealthCheckResponse;
  }
}