import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NodeFetchError } from '../../errors/node.fetch.error';
import helpers from 'src/libs/helpers';
import { FetchHistory } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/libs/constants';

@Injectable()
export class FetchHistoryService {
  constructor(
    @InjectRepository(FetchHistory, DatabaseConnectionNames.CDN)
    private readonly fetchHistoryRepository: Repository<FetchHistory>,
  ) {}

  private transformBody(body: any) {
    if (typeof body === 'string' && body.length > 2000) {
      body = 'request body too long';
    }

    if (body instanceof URLSearchParams || body instanceof FormData) {
      body = Object.fromEntries(body.entries());
    }

    if (helpers.isJSONStringAnObject(body)) {
      body = JSON.parse(body);
    }

    if (typeof body === 'object') {
      const keywordInKey = 'password';
      const replaceValue = 'string';
      body = helpers.replaceObjectValuesByKeywordInKey(body, keywordInKey, replaceValue);
    }

    return body;
  }

  async saveHistory(url: string, headers?: any, body?: any) {
    const transformBody = this.transformBody(body);
    return this.fetchHistoryRepository.save({ url, headers, body: transformBody });
  }

  async setRequestSuccess(id: number) {
    return this.fetchHistoryRepository.save({ id, isSuccess: true });
  }

  async saveError(error: any, id: number) {
    if (error instanceof NodeFetchError) error = error.toJSON();
    return this.fetchHistoryRepository.save({ id, fetchError: { error } });
  }

  @Cron(CronExpression.EVERY_12_HOURS)
  async autoClearingOutdatedTasks() {
    return this.fetchHistoryRepository
      .createQueryBuilder()
      .delete()
      .where("updated_at < NOW() - INTERVAL '14 day'")
      .execute();
  }
}
