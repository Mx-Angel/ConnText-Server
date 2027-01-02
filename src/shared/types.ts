export const HealthCheckStatus = {
  PASS: 'pass',
  WARN: 'warn',
  FAIL: 'fail',
} as const;

export type HealthCheckStatus = (typeof HealthCheckStatus)[keyof typeof HealthCheckStatus];

export type HealthCheckServiceResponse = {
  service_name: string;
  status: HealthCheckStatus;
  round_trip_latency_ms?: number;
  message?: string | undefined;
};

export type HealthCheckFullResponse = {
  overall_status: HealthCheckStatus;
  services: {
    [serviceName: string]: {
      status: HealthCheckStatus;
      round_trip_latency_ms: number;
      message?: string | undefined;
    };
  };
};