import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { DefaultSellerTypes } from 'src/app/ads/constants';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { SellerTypes } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Repository } from 'typeorm';

@Injectable()
export class DefaultSellerTypesSeeder implements Seeder {
  constructor(
    @InjectRepository(SellerTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerTypesRepository: Repository<SellerTypes>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    await this.createDefaultType();
  }

  private async createDefaultType(): Promise<void> {
    try {
      const defaultTypes = Object.values(DefaultSellerTypes);
      for (const type of defaultTypes) {
        await this.sellerTypesRepository.upsert(
          { type },
          {
            conflictPaths: ['type'],
            skipUpdateIfNoValuesChanged: true,
            upsertType: 'on-duplicate-key-update',
          },
        );
      }
    } catch (error) {
      this.loggerService.error(error, `Run seller types seeder error`);
    }
  }

  async drop(): Promise<void> {}
}
