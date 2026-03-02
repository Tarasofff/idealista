import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { Token } from 'src/database/entities';
import { DatabaseConnectionNames, parSoftServicesUserAgent, storage } from 'src/libs/constants';
import { AppConfig, CdnAuthData } from 'src/libs/types';
import { Repository } from 'typeorm';
import { HeadersInit } from 'node-fetch';
import helpers from 'src/libs/helpers';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';

@Injectable()
export class AuthService {
  private credentials: CdnAuthData;

  constructor(
    private readonly fetchService: FetchService,
    @InjectRepository(Token, DatabaseConnectionNames.CDN)
    private readonly tokenRepository: Repository<Token>,
    private readonly configService: ConfigService<AppConfig>,
    private readonly loggerService: ConsoleLoggerService,
  ) {
    this.credentials = this.configService.get<CdnAuthData>('auth');
  }

  async auth(): Promise<string> {
    const authData: CdnAuthData = {
      password: this.credentials.password,
      username: this.credentials.username,
    };

    if (!authData.password || !authData.username) {
      this.loggerService.error(`Empty auth data: ${authData}`);
      return;
    }

    const headers: HeadersInit = {
      accept: '*/*',
      'accept-language': 'ru,en;q=0.9',
      'cache-control': 'no-cache',
      'content-type': 'application/json',
      pragma: 'no-cache',
      'sec-ch-ua-mobile': '?0',
      'sec-fetch-dest': 'empty',
      'sec-fetch-mode': 'cors',
      'sec-fetch-site': 'same-origin',
      Referer: 'strict-origin-when-cross-origin',
      'User-Agent': parSoftServicesUserAgent,
    };

    const body = JSON.stringify(authData);
    const url = storage.url + storage.auth;

    for (;;) {
      try {
        const response = await this.fetchService.fetch(url, {
          headers,
          body,
          method: 'POST',
        });

        const text = await response.text();
        const { access_token } = JSON.parse(text);
        return access_token;
      } catch (error) {
        this.loggerService.error(error, error?.trace, error?.context);
      }

      await helpers.delay(15000);
    }
  }

  async getToken() {
    return this.tokenRepository.findOne({ where: {}, order: { id: 'DESC' } });
  }

  async updateToken(id: number, token: string): Promise<Token> {
    return this.tokenRepository.save({ id, token });
  }
}
