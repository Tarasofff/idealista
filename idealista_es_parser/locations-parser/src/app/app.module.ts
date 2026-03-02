import { LocationsModule } from './locations/locations.module';
import { FetchModule } from './fetch/fetch.module';
import { LoggerModule } from './logger/logger.module';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app.config';
import { ScheduleModule } from '@nestjs/schedule';
import { AppConfig, DatabaseConnection, DbConnectionFieldName } from 'src/libs/types';
import { DatabaseConnectionNames } from 'src/core/constants';
import { ParserModule } from './parser/parser.module';

@Module({
  imports: [
    LocationsModule,
    FetchModule,
    ParserModule,
    LoggerModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig] }),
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
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      name: DatabaseConnectionNames.LOCATIONS,
      useFactory: (configService: ConfigService<AppConfig>) => ({
        name: DatabaseConnectionNames.LOCATIONS,
        ...configService.get<DatabaseConnection<DbConnectionFieldName>>('database').connection.locations,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
  ],
  exports: [ConfigModule, LocationsModule, FetchModule, LoggerModule, ParserModule],
  providers: [],
})
export class AppModule {}
