import * as dotenv from 'dotenv';
import path from 'path';
import { DatabaseConnectionNames } from '../libs/constants';
import { DataSourceOptions } from 'typeorm';
import { AppConfig } from '../libs/types';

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
  migrationsTableName: 'migrations',
};

export default (): AppConfig => ({
  database: {
    connection: {
      allRealEstateAds: {
        ...connection,
        entities: [`dist/database/entities/all-real-estate-ads/**/*.entity.js`],
        schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
      },
      cdn: {
        ...connection,
        entities: [`dist/database/entities/cdn/**/*.entity.js`],
        migrations: [`dist/database/migrations/**/*-migration.js`],
        schema: DatabaseConnectionNames.CDN,
        synchronize: false,
      },
    },
  },
  proxy: {
    host: env.PROXY_HOST,
    port: parseInt(env.PROXY_PORT),
    login: env.PROXY_LOGIN,
    password: env.PROXY_PASSWORD,
  },
  telegram: {
    botUrl: env.TELEGRAM_LOGGER_BOT_URL,
    botNickname: env.TELEGRAM_LOGGER_BOT_NICKNAME,
    botToken: env.TELEGRAM_LOGGER_BOT_TOKEN,
  },
  auth: {
    username: env.CDN_USERNAME,
    password: env.CDN_PASSWORD,
  },
  secretKey: env.SECRET_KEY,
  cdnPathUsageLimit: 100,
});
