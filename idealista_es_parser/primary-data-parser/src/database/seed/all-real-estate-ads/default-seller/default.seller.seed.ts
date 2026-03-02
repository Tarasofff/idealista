import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { DefaultSellerProps, DefaultSellerTypes } from 'src/app/ads/constants';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Seller, SellerTypes } from 'src/database/entities';
import { Repository } from 'typeorm';

@Injectable()
export class DefaultSellerSeeder implements Seeder {
  constructor(
    @InjectRepository(Seller, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerRepository: Repository<Seller>,
    @InjectRepository(SellerTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerTypesRepository: Repository<SellerTypes>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    await this.createDefaultSeller();
  }

  private async createDefaultSeller(): Promise<void> {
    try {
      const sellerData = { code: DefaultSellerProps.CODE, commercialName: DefaultSellerProps.COMMERCIAL_NAME };
      const type = { type: DefaultSellerTypes.PRIVATE };

      const existSeller = await this.sellerRepository.findOne({
        where: { ...sellerData, type },
        relations: { type: true },
      });

      if (!existSeller) {
        const existType = await this.sellerTypesRepository.findOne({ where: type });
        await this.sellerRepository.save({ ...sellerData, type: existType, updated: true });
      }
    } catch (error) {
      this.loggerService.error(error, `Run seller seeder error`);
    }
  }

  async drop(): Promise<void> {}
}
