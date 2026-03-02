import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportService } from './service/report.service';
import { Module } from '@nestjs/common';
import { DatabaseConnectionNames } from 'src/core/constants';
import { Countries, RealEstateAd, Seller, SellerContacts } from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';

@Module({
  imports: [
    TypeOrmModule.forFeature(
      [RealEstateAd, Seller, SellerContacts, Countries],
      DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
    ),
    LoggerModule,
  ],
  providers: [ReportService],
})
export class ReportModule {}
