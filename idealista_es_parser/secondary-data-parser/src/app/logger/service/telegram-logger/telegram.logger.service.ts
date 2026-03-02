import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import fetch from 'node-fetch';
import { countryCode } from 'src/core/constants';
import helpers from 'src/core/helpers';
import { BuildFetchError } from 'src/libs/types';
import { AppConfig, TelegramConfig, TelegramLogger } from 'src/libs/types';

@Injectable()
export class TelegramLoggerService {
  private telegramLoggerConfig: TelegramConfig;

  constructor(private readonly configService: ConfigService<AppConfig>) {
    this.telegramLoggerConfig = this.configService.get<TelegramLogger>('telegram').logger;
  }
  async sendMessage(message: any, trace?: string, context?: string) {
    if (
      !this.telegramLoggerConfig.botToken ||
      !this.telegramLoggerConfig.botNickname ||
      !this.telegramLoggerConfig.botUrl
    )
      return;

    const params = {
      bot_nickname: this.telegramLoggerConfig.botNickname,
      text: `[${new Date().toLocaleString()}] ~ [IDEALISTA ${countryCode.toUpperCase()} SECONDARY DATA PARSER] ~ ${message instanceof Error ? this.parseError(message, trace, context) : helpers.stripTags(message)}`,
      token: this.telegramLoggerConfig.botToken,
    };

    const url = `${this.telegramLoggerConfig.botUrl}${new URLSearchParams(params).toString()}`;

    fetch(url, { method: 'GET' }).catch((e) => console.log(`Failed send telegram message: ${e?.response?.statusCode}`));
  }

  private parseError(exception: Error | BuildFetchError, trace?: string, context?: string) {
    const nativeError = exception as Error;
    const buildError = exception as BuildFetchError;

    const exceptionStack = nativeError?.stack || buildError?.stack;
    const exceptionMessage = nativeError?.message || buildError?.response?.statusText;
    const exceptionType = nativeError?.name || buildError?.response?.type;

    return `<b>ExceptionType</b>: ${helpers.stripTags(exceptionType)}
    <b>ExceptionMessage</b>: ${helpers.stripTags(exceptionMessage)}
    <b>ExceptionStack</b>: ${helpers.stripTags(exceptionStack)}
    <b>ExceptionTrace</b>: ${helpers.stripTags(helpers.textPrettify(trace))}
    <b>ExceptionContext</b>: ${helpers.stripTags(helpers.textPrettify(context))}
    <b>Exception</b>: ${exception}`;
  }
}
