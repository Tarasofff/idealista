import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { INestApplication } from '@nestjs/common';
import { ConsoleLoggerService } from './app/logger/service/console-logger/console.logger.service';
import { ImageService } from './app/image/service/image.service';

const handleHostEnvironmentError = (app: INestApplication) => {
  const logService = app.get<ConsoleLoggerService>(ConsoleLoggerService);

  process.on('uncaughtException', (err) => {
    logService.error(err, 'uncaughtException');
  });

  process.on('unhandledRejection', (err) => {
    logService.error(err, 'unhandledRejection');
  });
};

const onAppBootstrap = (app: INestApplication) => {
  const imageService = app.get<ImageService>(ImageService);

  imageService.onAppBootstrap();
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  handleHostEnvironmentError(app);

  await app.listen(3500);

  onAppBootstrap(app);
}

bootstrap();
