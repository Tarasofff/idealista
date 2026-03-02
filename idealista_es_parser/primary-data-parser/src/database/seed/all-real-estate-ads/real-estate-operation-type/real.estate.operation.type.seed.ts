import { Injectable } from '@nestjs/common';
import { Seeder } from 'nestjs-seeder';
import realEstateOperationTypes from '../../../../libs/static/real-estate/real-estate-operation-types.json';
import { InjectRepository } from '@nestjs/typeorm';
import { RealEstateOperationTypes } from 'src/database/entities';
import { Repository } from 'typeorm';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { DatabaseConnectionNames } from 'src/core/constants';
import { OperationTypes } from 'src/libs/types';

interface OperationType {
  type: OperationTypes;
}

@Injectable()
export class RealEstateOperationTypeSeeder implements Seeder {
  constructor(
    @InjectRepository(RealEstateOperationTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly typeOfRealEstateActionRepository: Repository<RealEstateOperationTypes>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    await this.createTypeOfRealEstateActionRepository();
  }

  private async createTypeOfRealEstateActionRepository(): Promise<void> {
    try {
      for (const type of realEstateOperationTypes as OperationType[]) {
        await this.typeOfRealEstateActionRepository.upsert(type, {
          conflictPaths: ['type'],
          skipUpdateIfNoValuesChanged: true,
          upsertType: 'on-duplicate-key-update',
        });
      }
    } catch (error) {
      this.loggerService.error(error, `Run real estate operation types seeder error`);
    }
  }

  async drop(): Promise<void> {}
}
