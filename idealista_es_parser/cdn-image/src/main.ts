import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { INestApplication } from '@nestjs/common';
import { ConsoleLoggerService } from './app/logger/service/console-logger/console.logger.service';
import { ImageService } from './app/image/service/image.service';

const handleHostEnvironmentError = (app: INestApplication) => {
  const logService = app.get<ConsoleLoggerService>(ConsoleLoggerService);
  const imageService = app.get<ImageService>(ImageService);

  process.on('uncaughtException', (err) => {
    logService.error(err, 'uncaughtException', 'Restart parser');
    imageService.onAppBootstrap();
  });

  process.on('unhandledRejection', (err) => {
    logService.error(err, 'unhandledRejection', 'Restart parser');
    imageService.onAppBootstrap();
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
