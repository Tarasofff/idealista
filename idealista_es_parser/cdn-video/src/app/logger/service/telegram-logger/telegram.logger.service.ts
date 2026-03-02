import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import fetch from 'node-fetch';
import { AppConfig, BuildError, TelegramConfig } from 'src/libs/types';
import { NodeFetchError } from 'src/app/fetch/errors/node.fetch.error';
import helpers from 'src/libs/helpers';
import { country } from 'src/libs/constants';

@Injectable()
export class TelegramLoggerService {
  private telegramConfig: TelegramConfig;

  constructor(private readonly configService: ConfigService<AppConfig>) {
    this.telegramConfig = this.configService.get<TelegramConfig>('telegram');
  }
  async sendMessage(message: any, trace?: string, context?: string) {
    if (!this.telegramConfig.botToken || !this.telegramConfig.botNickname || !this.telegramConfig.botUrl) return;
    const params = {
      bot_nickname: this.telegramConfig.botNickname,
      text: `[${new Date().toLocaleString()}] ~ [IDEALISTA ${country} CDN VIDEO] ~ ${
        message instanceof Error || message instanceof NodeFetchError
          ? this.parseError(message, trace, context)
          : helpers.stripTags(message)
      }`,
      token: this.telegramConfig.botToken,
    };

    const url = `${this.telegramConfig.botUrl}${new URLSearchParams(params).toString()}`;
    await fetch(url, { method: 'GET' }).catch((e) => {
      console.log(`Send telegram message error: ${e}`);
    });
  }

  private parseError(exception: Error | BuildError, trace?: string, context?: string) {
    const nativeError = exception as Error;
    const buildError = exception as BuildError;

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
