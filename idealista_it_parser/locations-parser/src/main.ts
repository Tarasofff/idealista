import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { INestApplication } from '@nestjs/common';
import { ConsoleLoggerService } from './app/logger/service/console-logger/console.logger.service';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from './libs/types';

const handleHostEnvironmentError = (app: INestApplication) => {
  const logService = app.get<ConsoleLoggerService>(ConsoleLoggerService);

  process.on('uncaughtException', (err) => {
    logService.error(err, 'uncaughtException');
  });

  process.on('unhandledRejection', (err) => {
    logService.error(err, 'unhandledRejection');
  });
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  handleHostEnvironmentError(app);

  const configService = app.get<ConfigService<AppConfig>>(ConfigService);
  const port = configService.get('port');

  await app.listen(port);
}
bootstrap();
