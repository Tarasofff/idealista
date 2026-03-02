import { Module } from '@nestjs/common';
import { QueueService } from './service/queue/queue.service';
import { WorkerService } from './service/worker/worker.service';
import { ProxyService } from './service/proxy/proxy.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Locations, Worker } from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';
import { ParserModule } from '../parser/parser.module';
import { ApiAccessModule } from '../api-access/api.access.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Worker, Locations], DatabaseConnectionNames.PRIMARY),
    LoggerModule,
    ParserModule,
    ApiAccessModule,
  ],
  providers: [QueueService, WorkerService, ProxyService],
})
export class QueueModule {}
