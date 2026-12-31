import dotenv from 'dotenv';

dotenv.config();

export const DB_BIND_HOST = process.env.DB_HOST || '0.0.0.0';
export const DB_CONNECTION_HOST = process.env.DB_CONNECTION_HOST || 'db';
export const DB_PORT = parseInt(process.env.DB_PORT || '5342', 10);
export const DB_NAME = process.env.DB_NAME;
export const DB_USER = process.env.DB_USER;
export const DB_PASS = process.env.DB_PASS;

export const AUDIT_BIND_HOST = process.env.AUDIT_HOST || '0.0.0.0';
export const AUDIT_CONNECTION_HOST = process.env.AUDIT_CONNECTION_HOST || 'audit';
export const AUDIT_PORT = parseInt(process.env.AUDIT_PORT || '4000', 10);

export const AUTH_BIND_HOST = process.env.AUTH_HOST || '0.0.0.0';
export const AUTH_CONNECTION_HOST = process.env.AUTH_CONNECTION_HOST || 'auth';
export const AUTH_PORT = parseInt(process.env.AUTH_PORT || '4010', 10);

export const GATEWAY_BIND_HOST = process.env.GATEWAY_HOST || '0.0.0.0';
export const GATEWAY_CONNECTION_HOST = process.env.GATEWAY_CONNECTION_HOST || 'gateway';
export const GATEWAY_PORT = parseInt(process.env.GATEWAY_PORT || '4020', 10);

export const MEDIA_BIND_HOST = process.env.MEDIA_HOST || '0.0.0.0';
export const MEDIA_CONNECTION_HOST = process.env.MEDIA_CONNECTION_HOST || 'media';
export const MEDIA_PORT = parseInt(process.env.MEDIA_PORT || '4030', 10);

export const MESSAGING_BIND_HOST = process.env.MESSAGING_HOST || '0.0.0.0';
export const MESSAGING_CONNECTION_HOST = process.env.MESSAGING_CONNECTION_HOST || 'messaging';
export const MESSAGING_PORT = parseInt(process.env.MESSAGING_PORT || '4040', 10);

export const NOTIFICATION_BIND_HOST = process.env.NOTIFICATION_HOST || '0.0.0.0';
export const NOTIFICATION_CONNECTION_HOST = process.env.NOTIFICATION_CONNECTION_HOST || 'notification';
export const NOTIFICATION_PORT = parseInt(process.env.NOTIFICATION_PORT || '4050', 10);

export const RTC_BIND_HOST = process.env.RTC_HOST || '0.0.0.0';
export const RTC_CONNECTION_HOST = process.env.RTC_CONNECTION_HOST || 'rtc';
export const RTC_PORT = parseInt(process.env.RTC_PORT || '4060', 10);

export const SERVER_MANAGEMENT_BIND_HOST = process.env.SERVER_MANAGEMENT_HOST || '0.0.0.0';
export const SERVER_MANAGEMENT_CONNECTION_HOST = process.env.SERVER_MANAGEMENT_CONNECTION_HOST || 'server-management';
export const SERVER_MANAGEMENT_PORT = parseInt(process.env.SERVER_MANAGEMENT_PORT || '4070', 10);

export const SOCIAL_BIND_HOST = process.env.SOCIAL_HOST || '0.0.0.0';
export const SOCIAL_CONNECTION_HOST = process.env.SOCIAL_CONNECTION_HOST || 'social';
export const SOCIAL_PORT = parseInt(process.env.SOCIAL_PORT || '4080', 10);

export const SYSTEM_MANAGEMENT_BIND_HOST = process.env.SYSTEM_MANAGEMENT_HOST || '0.0.0.0';
export const SYSTEM_MANAGEMENT_CONNECTION_HOST = process.env.SYSTEM_MANAGEMENT_CONNECTION_HOST || 'system-management';
export const SYSTEM_MANAGEMENT_PORT = parseInt(process.env.SYSTEM_MANAGEMENT_PORT || '4090', 10);

export const SERVICE_URLS = [
    `http://${AUDIT_CONNECTION_HOST}:${AUDIT_PORT}/${AUDIT_CONNECTION_HOST}/health`,
    `http://${AUTH_CONNECTION_HOST}:${AUTH_PORT}/${AUTH_CONNECTION_HOST}/health`,
    `http://${MEDIA_CONNECTION_HOST}:${MEDIA_PORT}/${MEDIA_CONNECTION_HOST}/health`,
    `http://${MESSAGING_CONNECTION_HOST}:${MESSAGING_PORT}/${MESSAGING_CONNECTION_HOST}/health`,
    `http://${NOTIFICATION_CONNECTION_HOST}:${NOTIFICATION_PORT}/${NOTIFICATION_CONNECTION_HOST}/health`,
    `http://${RTC_CONNECTION_HOST}:${RTC_PORT}/${RTC_CONNECTION_HOST}/health`,
    `http://${SERVER_MANAGEMENT_CONNECTION_HOST}:${SERVER_MANAGEMENT_PORT}/${SERVER_MANAGEMENT_CONNECTION_HOST}/health`,
    `http://${SYSTEM_MANAGEMENT_CONNECTION_HOST}:${SYSTEM_MANAGEMENT_PORT}/${SYSTEM_MANAGEMENT_CONNECTION_HOST}/health`,
    `http://${SOCIAL_CONNECTION_HOST}:${SOCIAL_PORT}/${SOCIAL_CONNECTION_HOST}/health`
  ];

if (!DB_NAME || !DB_USER || !DB_PASS) throw new Error('Missing database environment variables');
