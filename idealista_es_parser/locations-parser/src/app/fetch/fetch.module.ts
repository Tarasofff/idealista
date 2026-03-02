import { FetchService } from './service/fetch/fetch.service';
import { Module } from '@nestjs/common';
import { HttpRequestLogService } from './service/http-request-log/http.request.log.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpRequestLogs } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';

@Module({
  imports: [TypeOrmModule.forFeature([HttpRequestLogs], DatabaseConnectionNames.LOCATIONS)],
  providers: [FetchService, HttpRequestLogService],
  exports: [FetchService],
})
export class FetchModule {}
