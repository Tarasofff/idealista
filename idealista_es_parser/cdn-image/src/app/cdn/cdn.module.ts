import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Token } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { FetchModule } from '../fetch/fetch.module';
import { LoggerModule } from '../logger/logger.module';
import { UploadService } from './service/upload/upload.service';
import { Module } from '@nestjs/common';
import { AuthService } from './service/auth/auth.service';

@Module({
  imports: [FetchModule, LoggerModule, TypeOrmModule.forFeature([Token], DatabaseConnectionNames.CDN), ConfigModule],
  providers: [UploadService, AuthService],
  exports: [UploadService, AuthService],
})
export class CdnModule {}
