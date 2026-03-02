import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { RealEstateTypes } from 'src/database/entities';
import { Repository } from 'typeorm';
import realEstateTypes from '../../../../libs/static/real-estate/real-estate-types.json';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { DatabaseConnectionNames } from 'src/core/constants';
import { PropertyTypes } from 'src/libs/types';

interface PropertyType {
  type: PropertyTypes;
}

@Injectable()
export class RealEstateTypesSeeder implements Seeder {
  constructor(
    @InjectRepository(RealEstateTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateTypeRepository: Repository<RealEstateTypes>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    await this.createRealEstateTypes();
  }

  private async createRealEstateTypes(): Promise<void> {
    try {
      for (const type of realEstateTypes as PropertyType[]) {
        await this.realEstateTypeRepository.upsert(type, {
          conflictPaths: ['type'],
          skipUpdateIfNoValuesChanged: true,
          upsertType: 'on-duplicate-key-update',
        });
      }
    } catch (error) {
      this.loggerService.error(error, `Run real estate types seeder error`);
    }
  }

  async drop(): Promise<void> {}
}
