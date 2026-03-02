import { ParserModule } from './parser/parser.module';
import { FetchModule } from './fetch/fetch.module';
import { LoggerModule } from './logger/logger.module';
import { AdsModule } from './ads/ads.module';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app.config';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseConnectionNames } from 'src/core/constants';
import { DatabaseConnection, DbConnectionFieldName } from 'src/libs/types';
import { ApiAccessModule } from './api-access/api.access.module';
import { QueueModule } from './queue/queue.module';

@Module({
  imports: [
    ParserModule,
    FetchModule,
    LoggerModule,
    AdsModule,
    ApiAccessModule,
    QueueModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
      useFactory: (configService: ConfigService) => ({
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.allRealEstateAds,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.SECONDARY,
      useFactory: (configService: ConfigService) => ({
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.secondary,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
  ],
  exports: [ConfigModule, ParserModule, FetchModule, LoggerModule, AdsModule, ApiAccessModule, QueueModule],
  providers: [],
})
export class AppModule {}
