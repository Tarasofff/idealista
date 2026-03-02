import { DataSourceOptions } from 'typeorm';
import { ProxyConfig } from './fetch.type';
import { TelegramLogger } from './logger.type';

export interface IdealistaApiConfig {
  signatureKey: string;
  apiKey: string;
  appPassword: string;
}

export type DatabaseConnection<T extends string> = {
  connection: {
    [connection in T]: DataSourceOptions;
  };
};

export interface Crypto {
  secretKey: string;
  vector: number;
}

export interface Limits {
  min: number;
  max: number;
}

export interface FingerprintOptions {
  usageLimit: Limits;
}

export type DbConnectionFieldName = 'history' | 'primary' | 'allRealEstateAds';

export interface AppConfig {
  port: number;
  database: DatabaseConnection<DbConnectionFieldName>;
  proxy: ProxyConfig;
  telegram: TelegramLogger;
  idealistaApi: IdealistaApiConfig;
  crypto: Crypto;
  fingerprint: FingerprintOptions;
}
