import { TypeOrmModule } from '@nestjs/typeorm';
import { RealEstateImage } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/libs/constants';
import { FetchModule } from '../fetch/fetch.module';
import { LoggerModule } from '../logger/logger.module';
import { ImageService } from './service/image.service';
import { Module } from '@nestjs/common';
import { CdnModule } from '../cdn/cdn.module';
import { PathControlModule } from '../path-control/path.control.module';

@Module({
  imports: [
    FetchModule,
    LoggerModule,
    CdnModule,
    PathControlModule,
    TypeOrmModule.forFeature([RealEstateImage], DatabaseConnectionNames.ALL_REAL_ESTATE_ADS),
  ],
  providers: [ImageService],
})
export class ImageModule {}
