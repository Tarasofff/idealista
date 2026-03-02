import { Injectable } from '@nestjs/common';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { HeadersInit } from 'node-fetch';
import { parSoftServicesUserAgent, storage } from 'src/libs/constants';
import { CdnFiles, CdnUpload } from 'src/libs/types';
import helpers from 'src/libs/helpers';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class UploadService {
  constructor(
    private readonly fetchService: FetchService,
    private readonly authService: AuthService,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async upload(files: CdnFiles[]): Promise<CdnUpload[]> {
    const { token, id } = await this.authService.getToken();

    const headers: HeadersInit = {
      accept: 'application/json',
      'accept-language': 'ru,en;q=0.9',
      authorization: `Bearer ${token}`,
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

    const body = JSON.stringify({ files });

    const url = storage.url + storage.uploadBase64;

    try {
      const response = await this.fetchService.fetch(url, {
        headers,
        body,
        method: 'POST',
      });

      return await response.json();
    } catch (error) {
      if (error?.response?.status === 401) {
        const newToken = await this.authService.auth();
        await this.authService.updateToken(id, newToken);
        return this.upload(files);
      }

      this.loggerService.error(error, null, `Upload on cdn error`);
      await helpers.delay(15000);
    }
  }
}
