import { Injectable } from '@nestjs/common';
import { TelegramLoggerService } from '../telegram-logger/telegram.logger.service';
import helpers from 'src/core/helpers';

@Injectable()
export class ConsoleLoggerService {
  constructor(private readonly telegramLoggerService: TelegramLoggerService) {}

  private prepareMessage(message: any) {
    return !(message instanceof Error)
      ? Object.prototype.toString.call(message).startsWith('[object')
        ? helpers.textPrettify(message)
        : helpers.stripTags(message.toString())
      : message;
  }

  error(message: any, context?: string): void {
    const trace = message && (message?.name || Object.getPrototypeOf(message).constructor.name);

    message = this.prepareMessage(message);

    this.telegramLoggerService.sendMessage(message, trace, context);

    console.error(`[${new Date().toLocaleString()}] ~ ERROR LOG:`, message, trace, context);
  }

  info(message: any) {
    this.telegramLoggerService.sendMessage(message);
    console.log('LOG INFO', message);
  }
}
