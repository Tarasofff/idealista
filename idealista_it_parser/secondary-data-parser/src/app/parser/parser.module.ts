import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdsProcessed, RealEstateAd, RealEstateOperationTypes, RealEstateTypes } from 'src/database/entities';
import { ConfigModule } from '@nestjs/config';
import { AdsModule } from '../ads/ads.module';
import { FetchModule } from '../fetch/fetch.module';
import { ParserService } from './service/parser/parser.service';
import { LoggerModule } from '../logger/logger.module';
import { DatabaseConnectionNames } from 'src/core/constants';
import { ParserManagerService } from './service/parser-manager/parser.manager.service';
import { ApiAccessModule } from '../api-access/api.access.module';

@Module({
  imports: [
    ConfigModule,
    FetchModule,
    AdsModule,
    ApiAccessModule,
    LoggerModule,
    TypeOrmModule.forFeature(
      [RealEstateOperationTypes, RealEstateTypes, RealEstateAd],
      DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
    ),
    TypeOrmModule.forFeature([AdsProcessed], DatabaseConnectionNames.SECONDARY),
  ],
  providers: [ParserService, ParserManagerService],
  exports: [ParserService, ParserManagerService],
})
export class ParserModule {}
