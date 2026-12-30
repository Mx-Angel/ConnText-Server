import dotenv from 'dotenv';

dotenv.config();

export const DB_HOST = process.env.DB_HOST || '127.0.0.1';
export const DB_PORT = parseInt(process.env.DB_PORT || '5342', 10);
export const DB_NAME = process.env.DB_NAME;
export const DB_USER = process.env.DB_USER;
export const DB_PASS = process.env.DB_PASS;

export const AUDIT_HOST = process.env.AUDIT_HOST || '127.0.0.1';
export const AUDIT_PORT = parseInt(process.env.AUDIT_PORT || '4000', 10);

export const AUTH_HOST = process.env.AUTH_HOST || '127.0.0.1';
export const AUTH_PORT = parseInt(process.env.AUTH_PORT || '4010', 10);

export const GATEWAY_HOST = process.env.GATEWAY_HOST || '127.0.0.1';
export const GATEWAY_PORT = parseInt(process.env.GATEWAY_PORT || '4020', 10);

export const MEDIA_HOST = process.env.MEDIA_HOST || '127.0.0.1';
export const MEDIA_PORT = parseInt(process.env.MEDIA_PORT || '4030', 10);

export const MESSAGING_HOST = process.env.MESSAGING_HOST || '127.0.0.1';
export const MESSAGING_PORT = parseInt(process.env.MESSAGING_PORT || '4040', 10);

export const NOTIFICATION_HOST = process.env.NOTIFICATION_HOST || '127.0.0.1';
export const NOTIFICATION_PORT = parseInt(process.env.NOTIFICATION_PORT || '4050', 10);

export const RTC_HOST = process.env.RTC_HOST || '127.0.0.1';
export const RTC_PORT = parseInt(process.env.RTC_PORT || '4060', 10);

export const SERVER_MANAGEMENT_HOST = process.env.SERVER_MANAGEMENT_HOST || '127.0.0.1';
export const SERVER_MANAGEMENT_PORT = parseInt(process.env.SERVER_MANAGEMENT_PORT || '4070', 10);

export const SOCIAL_HOST = process.env.SOCIAL_HOST || '127.0.0.1';
export const SOCIAL_PORT = parseInt(process.env.SOCIAL_PORT || '4080', 10);

export const SYSTEM_MANAGEMENT_HOST = process.env.SYSTEM_MANAGEMENT_HOST || '127.0.0.1';
export const SYSTEM_MANAGEMENT_PORT = parseInt(process.env.SYSTEM_MANAGEMENT_PORT || '4090', 10);

export const SERVICE_URLS = [
    `http://audit:${AUDIT_PORT}/audit/health`,
    `http://auth:${AUTH_PORT}/auth/health`,
    `http://media:${MEDIA_PORT}/media/health`,
    `http://messaging:${MESSAGING_PORT}/messaging/health`,
    `http://notification:${NOTIFICATION_PORT}/notification/health`,
    `http://rtc:${RTC_PORT}/rtc/health`,
    `http://server-management:${SERVER_MANAGEMENT_PORT}/server/health`,
    `http://social:${SOCIAL_PORT}/social/health`
  ];

if (!DB_NAME || !DB_USER || !DB_PASS) throw new Error('Missing database environment variables');
