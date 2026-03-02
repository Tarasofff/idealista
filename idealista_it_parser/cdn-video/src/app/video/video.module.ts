import { TypeOrmModule } from '@nestjs/typeorm';
import { RealEstateVideo } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { FetchModule } from '../fetch/fetch.module';
import { LoggerModule } from '../logger/logger.module';
import { Module } from '@nestjs/common';
import { VideoService } from './service/video.service';
import { PathControlModule } from '../path-control/path.control.module';
import { CdnModule } from '../cdn/cdn.module';

@Module({
  imports: [
    FetchModule,
    LoggerModule,
    PathControlModule,
    CdnModule,
    TypeOrmModule.forFeature([RealEstateVideo], DatabaseConnectionNames.ALL_REAL_ESTATE_ADS),
  ],
  providers: [VideoService],
})
export class VideoModule {}
