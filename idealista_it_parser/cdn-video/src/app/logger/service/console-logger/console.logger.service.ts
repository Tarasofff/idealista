import { Injectable } from '@nestjs/common';
import { TelegramLoggerService } from '../telegram-logger/telegram.logger.service';
import { NodeFetchError } from 'src/app/fetch/errors/node.fetch.error';
import helpers from 'src/libs/helpers';

@Injectable()
export class ConsoleLoggerService {
  constructor(private readonly telegramLoggerService: TelegramLoggerService) {}

  error(message: any, trace?: any, context?: string): any {
    if (!(message instanceof Error) && !(message instanceof NodeFetchError)) {
      message =
        Object.prototype.toString.call(message) === '[object Object]'
          ? helpers.textPrettify(message)
          : helpers.stripTags(message.toString());
    }

    this.telegramLoggerService.sendMessage(message, trace, context);
    console.error(`[${new Date().toLocaleString()}] ~ ERROR LOG:`, message, trace, context);
  }
}
