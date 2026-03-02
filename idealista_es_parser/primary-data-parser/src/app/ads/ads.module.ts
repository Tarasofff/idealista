import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  Countries,
  Districts,
  LocationsCodes,
  Municipalities,
  Neighborhoods,
  Provinces,
  RealEstateAd,
  RealEstateAdHistory,
  RealEstateAdPromotionTypes,
  RealEstateAdStates,
  RealEstateDetailedSubTypes,
  RealEstateDetailedTypes,
  RealEstateEnergyCertificationTitles,
  RealEstateEnergyConsumptionTypes,
  RealEstateExtendedTypes,
  RealEstateHomeTypes,
  RealEstateHousingFurnitures,
  RealEstateImageTags,
  RealEstateLabels,
  RealEstateOperationTypes,
  RealEstateStatuses,
  RealEstateTypes,
  RealEstateVirtual3DTourCategories,
  RealEstateVirtual3DTourTypes,
  Seller,
  SellerContacts,
  SellerTypes,
} from 'src/database/entities';
import { AdsService } from './service/ads/ads.service';
import { LoggerModule } from '../logger/logger.module';
import { DatabaseConnectionNames } from 'src/core/constants';
import { LocationsService } from './service/locations/locations.service';
import { SellerService } from './service/seller/seller.service';
import { ApiAccessModule } from '../api-access/api.access.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    TypeOrmModule.forFeature(
      [
        RealEstateOperationTypes,
        RealEstateTypes,
        RealEstateAd,
        RealEstateAdHistory,
        RealEstateExtendedTypes,
        RealEstateDetailedTypes,
        RealEstateDetailedSubTypes,
        RealEstateAdStates,
        RealEstateLabels,
        RealEstateStatuses,
        RealEstateVirtual3DTourTypes,
        RealEstateVirtual3DTourCategories,
        RealEstateImageTags,
        RealEstateHousingFurnitures,
        RealEstateHomeTypes,
        RealEstateEnergyCertificationTitles,
        RealEstateEnergyConsumptionTypes,
        RealEstateAdPromotionTypes,
        LocationsCodes,
        Countries,
        Provinces,
        Municipalities,
        Districts,
        Neighborhoods,
        Seller,
        SellerTypes,
        SellerContacts,
      ],
      DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
    ),
    LoggerModule,
    ConfigModule,
    ApiAccessModule,
  ],
  providers: [AdsService, LocationsService, SellerService],
  exports: [AdsService, LocationsService, SellerService],
})
export class AdsModule {}
