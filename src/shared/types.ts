export type HealthCheckResponse = {
  service_name: string;
  latency_ms: number;
  message: string;
};

export type HealthCheckStatus = 'pass' | 'warn' | 'fail';

export type HealthCheckResponseAll = {
  status: HealthCheckStatus;
  services: {
    [serviceName: string]: {
      latency_ms: number;
      message: string;
    };
  };
};