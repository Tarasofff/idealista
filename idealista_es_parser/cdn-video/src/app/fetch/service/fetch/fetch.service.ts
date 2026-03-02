import { Injectable } from '@nestjs/common';
import fetch, { RequestInit, Response } from 'node-fetch';
import { FetchOptions, ProxyAuth } from 'src/libs/types';
import tunnel from 'tunnel';
import { FetchHistoryService } from '../history/fetch.history.service';
import { NodeFetchError } from '../../errors/node.fetch.error';
import helpers from 'src/libs/helpers';

@Injectable()
export class FetchService {
  private readonly expectedErrorStatuses = [401];

  constructor(private readonly fetchHistoryService: FetchHistoryService) {}

  private getAgent(proxy: ProxyAuth) {
    return tunnel.httpsOverHttp({
      proxy: {
        host: proxy.host,
        port: proxy.port,
        proxyAuth: `${proxy.login}:${proxy.password}`,
      },
      rejectUnauthorized: false,
    });
  }

  async fetch(url: string, options?: FetchOptions, proxy: ProxyAuth = null): Promise<Response> {
    let data = null;

    const agent = proxy && this.getAgent(proxy);

    let attempts = 2;
    const timeout = 14400000;

    for (;;) {
      const { id } = await this.fetchHistoryService.saveHistory(
        url,
        options?.headers as HeadersInit,
        options?.body as BodyInit,
      );

      attempts--;

      const controller = new AbortController();

      const abortTimer = setTimeout(() => {
        controller.abort();
      }, timeout);

      const requestInit: RequestInit = {
        ...options,
        agent,
        signal: controller.signal,
      };

      data = await fetch(url, requestInit)
        .then(async (response: Response) => {
          if (!response.ok) {
            const body = await response.text();
            throw new NodeFetchError(response, requestInit, body);
          }

          await this.fetchHistoryService.setRequestSuccess(id);

          return response;
        })
        .catch(async (error) => {
          await this.fetchHistoryService.saveError(error, id);

          const isExpectedErrorStatus = Boolean(
            this.expectedErrorStatuses.find((status) => status === error?.response?.status),
          );

          if (!attempts || isExpectedErrorStatus) {
            throw error;
          }
        })
        .finally(() => {
          clearTimeout(abortTimer);
        });

      if (data) break;
      await helpers.delay(10000);
    }

    return data;
  }
}
