import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { HttpRequestLogs } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';
import { HttpRequestLogsEntity } from 'src/libs/types';
import { Repository } from 'typeorm';
import helpers from 'src/core/helpers';
import { NodeFetchError } from 'src/core/errors';

@Injectable()
export class HttpRequestLogService {
  constructor(
    @InjectRepository(HttpRequestLogs, DatabaseConnectionNames.LOCATIONS)
    private readonly httpRequestLogsRepository: Repository<HttpRequestLogs>,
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

    return body;
  }

  async saveRequestLog(log: HttpRequestLogsEntity): Promise<HttpRequestLogs> {
    const transformLog = this.transformBody(log);
    return this.httpRequestLogsRepository.save(transformLog);
  }

  async setRequestSuccess(id: number) {
    return this.httpRequestLogsRepository.save({ id, isSuccess: true });
  }

  async saveErrorLog(error: any, httpRequestLogId: number, message?: string) {
    error = error instanceof NodeFetchError ? error.toJSON() : error.toString();

    return this.httpRequestLogsRepository.save({
      id: httpRequestLogId,
      error: { error, message },
    });
  }
}
