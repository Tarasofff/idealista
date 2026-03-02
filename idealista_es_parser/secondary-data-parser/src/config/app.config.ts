import * as dotenv from 'dotenv';
import path from 'path';
import { DatabaseConnectionNames, defaultThreadsCount } from '../core/constants';
import { DataSourceOptions } from 'typeorm';
import { ProxyConfig, AppConfig } from 'src/libs/types';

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

const getProxy = () => {
  const proxy: ProxyConfig = {};
  const connectionLimit = 10;

  let index = 1;

  for (;;) {
    const host = env['PROXY_HOST_' + index];
    const port = Number(env['PROXY_PORT_' + index]);
    const login = env['PROXY_LOGIN_' + index];
    const password = env['PROXY_PASSWORD_' + index];
    const workers = Number(env['PROXY_WORKERS_' + index]) || defaultThreadsCount;

    if (host && port && login && password && workers > 0 && workers <= connectionLimit) {
      Object.assign(proxy, {
        [index]: {
          host,
          port,
          login,
          password,
          workers,
        },
      });
    } else {
      return proxy;
    }

    ++index;
  }
};

export default (): AppConfig => ({
  port: parseInt(env.PORT),
  database: {
    connection: {
      secondary: {
        ...connection,
        migrationsTableName: 'migrations',
        entities: [`dist/database/entities/secondary/**/*.entity.js`],
        migrations: [`dist/database/migrations/**/*-migration.js`],
        schema: DatabaseConnectionNames.SECONDARY,
        synchronize: false,
      },
      allRealEstateAds: {
        ...connection,
        entities: [`dist/database/entities/all-real-estate-ads/**/*.entity.js`],
        schema: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
      },
    },
  },
  proxy: getProxy(),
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
});
