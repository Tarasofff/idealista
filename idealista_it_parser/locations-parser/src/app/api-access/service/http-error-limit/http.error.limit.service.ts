import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { HttpErrorLimit, HttpErrorTypes, Proxy } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';
import { EntityManager, Repository } from 'typeorm';
import { ErrorLimits } from '../../constants';
import { ErrorTypes, HttpErrorLimitFields, HttpErrorTypeValue } from 'src/libs/types';

@Injectable()
export class HttpErrorLimitService {
  constructor(
    @InjectRepository(HttpErrorLimit, DatabaseConnectionNames.LOCATIONS)
    private readonly httpErrorLimitRepository: Repository<HttpErrorLimit>,
    @InjectRepository(HttpErrorTypes, DatabaseConnectionNames.LOCATIONS)
    private readonly httpErrorTypesRepository: Repository<HttpErrorTypes>,
  ) {}

  async getAllErrorsLimits(proxyId: number) {
    const limits: {
      [key in HttpErrorLimitFields]?: HttpErrorLimit;
    } = {};

    for (const key of Object.keys(ErrorLimits) as Array<keyof typeof ErrorLimits>) {
      const errorLimit = await this.getHttpErrorLimit(ErrorLimits[key].type, proxyId);
      Object.assign(limits, { [key]: errorLimit });
    }

    return limits;
  }

  private findErrorLimitByType(type: string) {
    return Object.values(ErrorLimits).find((errorLimit) => errorLimit.type === type);
  }

  async resetAllLimitsExclude(proxyId: number, errorCounterId?: number) {
    const errorsLimits = await this.httpErrorLimitRepository.find({
      relations: { type: true, proxy: true },
      where: { proxy: { id: proxyId } },
    });
    for (const error of errorsLimits) {
      if (error.id !== errorCounterId) {
        const { limit } = this.findErrorLimitByType(error.type.value);
        await this.setLimit(error.id, limit);
      }
    }
  }

  private async getType(value: HttpErrorTypeValue) {
    const existType = await this.httpErrorTypesRepository.findOne({ where: { value: value } });
    if (existType) return existType;
    return this.httpErrorTypesRepository.save({ value });
  }

  async saveErrorsLimits(transaction: EntityManager, proxy: Proxy) {
    const errorCounters = Object.values(ErrorLimits);

    for (const counter of errorCounters) {
      const type = await this.getType(counter.type);

      const existHttpErrorLimit = await transaction.findOne(HttpErrorLimit, {
        where: { proxy: { id: proxy.id }, type: { id: type.id } },
        relations: { proxy: true, type: true },
      });

      if (!existHttpErrorLimit) {
        await transaction.save(HttpErrorLimit, { limit: counter.limit, proxy, type });
      }
    }
  }

  async getHttpErrorLimit(type: ErrorTypes, proxyId: number) {
    return this.httpErrorLimitRepository.findOne({
      where: { type: { value: type }, proxy: { id: proxyId } },
      relations: { type: true, proxy: true },
    });
  }

  async setLimit(id: number, limit: number) {
    return this.httpErrorLimitRepository.save({ id, limit });
  }
}
