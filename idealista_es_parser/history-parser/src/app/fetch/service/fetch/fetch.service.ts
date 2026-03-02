import { Injectable } from '@nestjs/common';
import fetch, { FetchError, RequestInit } from 'node-fetch';
import helpers from 'src/core/helpers';
import { CustomErrorClass, FetchOptions, ProxyAuth } from 'src/libs/types';
import tunnel from 'tunnel';
import { connectionErrorMessages, expectedErrorStatuses, mapErrorClassesByStatusCode } from '../../constants';
import { ApiNotFoundError, ApiXSSProtectionError, HttpConnectionError, NodeFetchError } from 'src/core/errors';
import { HttpRequestLogService } from '../http-request-log/http.request.log.service';
import { RequestFingerprint } from 'src/database/entities';

@Injectable()
export class FetchService {
  constructor(private readonly httpRequestLogService: HttpRequestLogService) {}

  private getHttpAgent(login: string, password: string, host: string, port: number) {
    return tunnel.httpsOverHttp({
      proxy: {
        host,
        port,
        proxyAuth: `${login}:${password}`,
      },
      rejectUnauthorized: false,
    });
  }

  private throwError(error: Error | FetchError | NodeFetchError): Promise<never> {
    if (error instanceof NodeFetchError && error.response.status) {
      const ErrorClass: CustomErrorClass = mapErrorClassesByStatusCode[error.response.status];

      if (ErrorClass) {
        const prettyError = helpers.textPrettify(error);

        if (
          ErrorClass instanceof ApiNotFoundError &&
          !error.body.length &&
          error.response.headers['x-xss-protection']
        ) {
          throw new ApiXSSProtectionError(prettyError, error.response, error.request, error.body);
        }

        throw new ErrorClass(prettyError, error.response, error.request, error.body);
      }
    }

    if (error instanceof FetchError && helpers.isSomeIncludes(error?.code || error?.message, connectionErrorMessages)) {
      throw new HttpConnectionError(error);
    }

    throw error;
  }

  async fetch<T>(url: string, options: FetchOptions, proxy?: ProxyAuth, fingerprint?: RequestFingerprint): Promise<T> {
    const agent = proxy && this.getHttpAgent(proxy.login, proxy.password, proxy.host, proxy.port);

    let attempts = 2;
    const timeout = 30000;

    for (;;) {
      --attempts;

      const controller = new AbortController();

      const abortTimer = setTimeout(() => {
        controller.abort();
      }, timeout);

      const requestInit: RequestInit = {
        ...options,
        agent,
        signal: controller.signal,
      };

      const requestLog = await this.httpRequestLogService.saveRequestLog({
        url,
        method: options.method,
        headers: options?.headers,
        body: options?.body,
        requestFingerprint: fingerprint,
      });

      try {
        const response = await fetch(url, requestInit);

        const text = await response.text();

        if (!response.ok) {
          throw new NodeFetchError(response, requestInit, text);
        }

        await this.httpRequestLogService.setRequestSuccess(requestLog.id);

        return JSON.parse(text);
      } catch (error) {
        await this.httpRequestLogService.saveErrorLog(error, requestLog.id);

        const isExpectedErrorStatus =
          error instanceof NodeFetchError && expectedErrorStatuses.some((status) => status === error.response.status);

        if (!attempts || isExpectedErrorStatus) {
          this.throwError(error);
        }

        await helpers.delay(10000);
      } finally {
        clearTimeout(abortTimer);
      }
    }
  }
}
