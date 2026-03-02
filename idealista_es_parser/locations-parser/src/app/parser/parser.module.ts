import { Module } from '@nestjs/common';
import { ParserService } from './service/parser/parser.service';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from '../logger/logger.module';
import { FetchModule } from '../fetch/fetch.module';
import { LocationsModule } from '../locations/locations.module';
import { ParserManagerService } from './service/parser-manager/parser.manager.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Proxy, SearchCombinationsProcessed, WorkLogs, WorkRun } from 'src/database/entities';
import { WorkLogService } from './service/work-log/work.log.service';
import { WorkRunService } from './service/work-run/work.run.service';
import { WorkService } from './service/work/work.service';
import { ApiAccessModule } from '../api-access/api.access.module';
import { ProxyService } from './service/proxy/proxy.service';

@Module({
  imports: [
    TypeOrmModule.forFeature(
      [WorkRun, WorkLogs, SearchCombinationsProcessed, Proxy],
      DatabaseConnectionNames.LOCATIONS,
    ),
    ConfigModule,
    LoggerModule,
    FetchModule,
    LocationsModule,
    ApiAccessModule,
  ],
  providers: [ParserService, ParserManagerService, WorkRunService, WorkLogService, WorkService, ProxyService],
})
export class ParserModule {}
