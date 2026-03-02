import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  RealEstateAd,
  RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys,
  RealEstateAdCharacteristicsDescriptionKeys,
  RealEstateAdCharacteristicsDescriptionTitles,
  RealEstateAdHistory,
  RealEstateAdPromotionTypes,
  RealEstateAdStates,
  RealEstateEnergyCertificationTitles,
  RealEstateEnergyConsumptionTypes,
  RealEstateExtendedTypes,
  RealEstateHomeTypes,
  RealEstateHousingFurnitures,
  RealEstateImageTags,
  RealEstateVirtual3DTourCategories,
  RealEstateVirtual3DTourTypes,
  Seller,
  SellerContacts,
  SellerTypes,
} from 'src/database/entities';
import { LoggerModule } from '../logger/logger.module';
import { DatabaseConnectionNames } from 'src/core/constants';
import { AdsService } from './service/ads/ads.service';
import { ConfigModule } from '@nestjs/config';
import { FetchModule } from '../fetch/fetch.module';
import { SellerService } from './service/seller/seller.service';
import { ApiAccessModule } from '../api-access/api.access.module';

@Module({
  imports: [
    TypeOrmModule.forFeature(
      [
        RealEstateAd,
        RealEstateExtendedTypes,
        RealEstateHomeTypes,
        RealEstateHousingFurnitures,
        RealEstateImageTags,
        RealEstateVirtual3DTourCategories,
        RealEstateVirtual3DTourTypes,
        RealEstateAdStates,
        RealEstateEnergyCertificationTitles,
        RealEstateEnergyConsumptionTypes,
        RealEstateAdHistory,
        RealEstateAdPromotionTypes,
        RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys,
        RealEstateAdCharacteristicsDescriptionKeys,
        RealEstateAdCharacteristicsDescriptionTitles,
        Seller,
        SellerTypes,
        SellerContacts,
      ],
      DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
    ),
    ApiAccessModule,
    ConfigModule,
    FetchModule,
    LoggerModule,
  ],
  providers: [AdsService, SellerService],
  exports: [AdsService, SellerService],
})
export class AdsModule {}
