import express, { type Express, type Request, type Response } from 'express';
import { GATEWAY_BIND_HOST, GATEWAY_PORT, SERVICE_URLS } from '@conntext/shared/constants';
import { connectionPool } from '@conntext/shared/database';
import { type HealthCheckServiceResponse, type HealthCheckFullResponse } from '@conntext/shared/types';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

// Note that no entry for gateway itself is included as round trip latency can only be measured from the caller, this will be implemented in the SDK (https://github.com/Mx-Angel/ConnText-SDK)
app.get('/gateway/health', async (req: Request, res: Response) => {
  try {
    // Get data from all services
    const results: HealthCheckServiceResponse[] = await Promise.all(SERVICE_URLS.map((url) => getServiceHealth(url)));
    results.push(await getDbHealth());

    let healthResponse: HealthCheckFullResponse = {
      overall_status: 'pass',
      services: {}
    };

    for (const result of results) {
      if (result.status === 'warn' && healthResponse.overall_status !== 'fail') {
        healthResponse.overall_status = 'warn';
      } else if (result.status === 'fail') {
        healthResponse.overall_status = 'fail';
      }
      // TODO: Add logic to set status to 'warn' if latency is out of a certain threshold (try env var maybe?)

      healthResponse.services[result.service_name] = {
        status: result.status,
        round_trip_latency_ms: result.round_trip_latency_ms ?? -1,
        message: result.message
      };
    }

    res.status(200).json(healthResponse);
  } catch (error: unknown) {
    console.error(`An error occured: ${error instanceof Error ? error.message : String(error)}`);
    res.status(500).json({ overall_status: 'fail', message: 'Internal Server Error' });
  }
});

app.listen(GATEWAY_PORT, GATEWAY_BIND_HOST, () => {
  console.log(`Gateway listening on port ${GATEWAY_BIND_HOST}:${GATEWAY_PORT}`);
});

async function getDbHealth(): Promise<HealthCheckServiceResponse> {
  const client = await connectionPool.connect();
  try {
    const start = Date.now();
    await client.query('SELECT 1');
    return { service_name: 'db', status: 'pass', round_trip_latency_ms: Date.now() - start, message: 'This is a placeholder value' } as HealthCheckServiceResponse;
  } catch (e) {
    console.error(`An error occured whilst testing the database: ${e instanceof Error ? e.message : String(e)}`);
    return { service_name: 'db', status: 'fail', round_trip_latency_ms: -1, message: 'Failed health check' } as HealthCheckServiceResponse;
  } finally {
    client.release();
  }
}

async function getServiceHealth(serviceUrl: string): Promise<HealthCheckServiceResponse> {
  try {
    let start = Date.now();
    const response = await fetch(serviceUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });
    let res = await response.json();
    res.round_trip_latency_ms = Date.now() - start;

    return res as HealthCheckServiceResponse;
  } catch (error: unknown) {
    console.error(`An error occured: ${error instanceof Error ? error.message : String(error)}`);
    return ({
      service_name: serviceUrl.match(/\/\/([^:]*):/)?.[1],
      status: 'fail',
      round_trip_latency_ms: -1,
      message: "Failed health check"
    }) as HealthCheckServiceResponse;
  }
}