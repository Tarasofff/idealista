import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  RequestFingerprint,
  HttpRequestLogs,
  HttpErrorLimit,
  HttpErrorTypes,
  Proxy,
  UserAgent,
  HttpErrorLogs,
} from 'src/database/entities';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from '../logger/logger.module';
import { FetchModule } from '../fetch/fetch.module';
import { DatabaseConnectionNames } from 'src/core/constants';
import { FingerprintService } from './service/fingerprint/fingerprint.service';
import { HeadersService } from './service/headers/headers.service';
import { ApiAuthService } from './service/auth/api.auth.service';
import { HttpErrorLimitService } from './service/http-error-limit/http.error.limit.service';

@Module({
  imports: [
    ConfigModule,
    LoggerModule,
    FetchModule,
    TypeOrmModule.forFeature(
      [HttpRequestLogs, HttpErrorLimit, HttpErrorTypes, RequestFingerprint, Proxy, UserAgent, HttpErrorLogs],
      DatabaseConnectionNames.SECONDARY,
    ),
  ],
  providers: [FingerprintService, HeadersService, ApiAuthService, HttpErrorLimitService],
  exports: [HttpErrorLimitService, FingerprintService, HeadersService],
})
export class ApiAccessModule {}
