import { Module } from '@nestjs/common';
import { ConsoleLoggerService } from './service/console-logger/console.logger.service';
import { TelegramLoggerService } from './service/telegram-logger/telegram.logger.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule],
  providers: [TelegramLoggerService, ConsoleLoggerService],
  exports: [TelegramLoggerService, ConsoleLoggerService],
})
export class LoggerModule {}
