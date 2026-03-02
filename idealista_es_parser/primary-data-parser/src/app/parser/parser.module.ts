import { ParserManagerService } from './service/parser-manager/parser.manager.service';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  AdsProcessed,
  Districts,
  LocationProcessed,
  Locations,
  LocationsCodes,
  Municipalities,
  Neighborhoods,
  Proxy,
  Worker,
  RealEstateAd,
  RealEstateOperationTypes,
  RealEstateTypes,
  SearchCombinationsProcessed,
} from 'src/database/entities';
import { ConfigModule } from '@nestjs/config';
import { AdsModule } from '../ads/ads.module';
import { FetchModule } from '../fetch/fetch.module';
import { LoggerModule } from '../logger/logger.module';
import { DatabaseConnectionNames } from 'src/core/constants';
import { ApiAccessModule } from '../api-access/api.access.module';
import { ParserService } from './service/parser/parser.service';

@Module({
  imports: [
    ConfigModule,
    ApiAccessModule,
    FetchModule,
    AdsModule,
    LoggerModule,
    TypeOrmModule.forFeature(
      [
        RealEstateOperationTypes,
        RealEstateTypes,
        RealEstateAd,
        Districts,
        Municipalities,
        Neighborhoods,
        LocationsCodes,
      ],
      DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
    ),
    TypeOrmModule.forFeature(
      [SearchCombinationsProcessed, Locations, LocationProcessed, Worker, Proxy],
      DatabaseConnectionNames.PRIMARY,
    ),
    TypeOrmModule.forFeature([AdsProcessed], DatabaseConnectionNames.HISTORY),
  ],
  providers: [ParserManagerService, ParserService],
  exports: [ParserService, ParserManagerService],
})
export class ParserModule {}
