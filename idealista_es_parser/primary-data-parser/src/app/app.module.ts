import { QueueModule } from './queue/queue.module';
import { ParserModule } from './parser/parser.module';
import { FetchModule } from './fetch/fetch.module';
import { LoggerModule } from './logger/logger.module';
import { AdsModule } from './ads/ads.module';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app.config';
import { ScheduleModule } from '@nestjs/schedule';
import { AppConfig, DatabaseConnection, DbConnectionFieldName } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';
import { ApiAccessModule } from './api-access/api.access.module';
import { ReportModule } from './report/report.module';

@Module({
  imports: [
    QueueModule,
    ReportModule,
    ParserModule,
    FetchModule,
    LoggerModule,
    AdsModule,
    ApiAccessModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        name: DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.allRealEstateAds,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.HISTORY,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        name: DatabaseConnectionNames.HISTORY,
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.history,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.PRIMARY,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        name: DatabaseConnectionNames.PRIMARY,
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.primary,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
  ],
  exports: [ReportModule, ParserModule, FetchModule, LoggerModule, AdsModule, ApiAccessModule],
  providers: [],
})
export class AppModule {}
