import { ConfigModule } from '@nestjs/config';
import { FetchService } from './service/fetch/fetch.service';
import { Module } from '@nestjs/common';
import { ProxyService } from './service/proxy/proxy.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FetchHistory, Proxy } from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';
import { FetchError } from 'node-fetch';
import { FetchHistoryService } from './service/history/fetch.history.service';
import { DatabaseConnectionNames } from 'src/libs/constants';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([Proxy, FetchHistory, FetchError], DatabaseConnectionNames.CDN),
    LoggerModule,
  ],
  providers: [FetchService, ProxyService, FetchHistoryService],
  exports: [FetchService, ProxyService],
})
export class FetchModule {}
