import { DataSourceOptions } from 'typeorm';
import { ProxyAuth } from './';

export interface TelegramConfig {
  botUrl?: string;
  botNickname?: string;
  botToken?: string;
}

export type DatabaseConnection<T extends string> = {
  connection: {
    [connection in T]: DataSourceOptions;
  };
};

export type DbConnectionFieldName = 'allRealEstateAds' | 'cdn';

export interface CdnAuthData {
  username: string;
  password: string;
}

export interface AppConfig {
  database: DatabaseConnection<DbConnectionFieldName>;
  telegram: TelegramConfig;
  auth: CdnAuthData;
  proxy: ProxyAuth;
  secretKey: string;
  cdnPathUsageLimit: number;
}
