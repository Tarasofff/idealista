import * as dotenv from 'dotenv';
import path from 'path';
import { DatabaseConnectionNames } from '../core/constants';
import { DataSourceOptions } from 'typeorm';
import { AppConfig } from 'src/libs/types';

dotenv.config({ path: path.resolve('.env') });
dotenv.config({ path: path.resolve('../environment/.env') });

const env = process.env;

const connection: DataSourceOptions = {
  type: 'postgres',
  host: env.POSTGRES_HOST,
  database: env.POSTGRES_DB,
  port: parseInt(env.POSTGRES_PORT),
  username: env.POSTGRES_USER,
  password: env.POSTGRES_PASSWORD,
};

export default (): AppConfig => ({
  port: parseInt(env.PORT),
  database: {
    connection: {
      primary: {
        ...connection,
        entities: ['dist/database/entities/primary/**/*.entity.js'],
        schema: DatabaseConnectionNames.PRIMARY,
      },
      locations: {
        ...connection,
        entities: ['dist/database/entities/locations/**/*.entity.js'],
        migrations: ['dist/database/migrations/*-migration.js'],
        schema: DatabaseConnectionNames.LOCATIONS,
        synchronize: false,
      },
    },
  },
  proxy: {
    login: env.PROXY_LOGIN,
    password: env.PROXY_PASSWORD,
    port: parseInt(env.PROXY_PORT),
    host: env.PROXY_HOST,
  },
  telegram: {
    logger: {
      botUrl: env.TELEGRAM_LOGGER_BOT_URL,
      botNickname: env.TELEGRAM_LOGGER_BOT_NICKNAME,
      botToken: env.TELEGRAM_LOGGER_BOT_TOKEN,
    },
  },
  idealistaApi: {
    signatureKey: env.IDEALISTA_SIGNATURE_KEY,
    apiKey: env.IDEALISTA_API_KEY,
    appPassword: env.IDEALISTA_APP_PASSWORD,
  },
  crypto: {
    secretKey: env.AES_256_KEY,
    vector: parseInt(env.AES_256_VECTOR),
  },
  fingerprint: { usageLimit: { min: 20, max: 30 } },
  parser: {
    runTime: 9, // 9 AM
  },
});
