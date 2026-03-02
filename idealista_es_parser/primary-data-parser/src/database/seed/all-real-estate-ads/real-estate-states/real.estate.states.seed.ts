import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { RealEstateAdStates } from 'src/database/entities';
import { Repository } from 'typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { DefaultAdStates } from 'src/app/ads/constants';

@Injectable()
export class RealEstateStatesSeeder implements Seeder {
  constructor(
    @InjectRepository(RealEstateAdStates, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdStatesRepository: Repository<RealEstateAdStates>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    await this.createPropertyTypes();
  }

  private async createPropertyTypes(): Promise<void> {
    try {
      const states = Object.values(DefaultAdStates);
      for (const state of states) {
        await this.realEstateAdStatesRepository.upsert(
          { state },
          {
            conflictPaths: ['state'],
            skipUpdateIfNoValuesChanged: true,
            upsertType: 'on-duplicate-key-update',
          },
        );
      }
    } catch (error) {
      this.loggerService.error(error, `Run real estate states seeder error`);
    }
  }

  async drop(): Promise<void> {}
}
