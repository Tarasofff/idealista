import {
  Seller,
  RealEstateVideo,
  RealEstateImage,
  RealEstateVirtual3DTour,
  RealEstateAdStates,
  RealEstateAdHistory,
  RealEstateExtendedTypes,
  RealEstateTypes,
  RealEstateDetailedTypes,
  Districts,
  Neighborhoods,
  Municipalities,
  RealEstateOperationTypes,
  RealEstateFeatures,
  RealEstateLabels,
  RealEstateSuggestedText,
  RealEstateStatuses,
  RealEstateEnergyCertification,
  RealEstateHousingFurnitures,
  RealEstateHomeTypes,
  RealEstateAd,
  RealEstateDetailedSubTypes,
  RealEstateEnergyCertificationTitles,
  RealEstateEnergyConsumption,
  RealEstateEnergyConsumptionTypes,
  RealEstateImageTags,
  RealEstateVirtual3DTourCategories,
  RealEstateVirtual3DTourTypes,
  RealEstateAdPromotionTypes,
  RealEstateAdCharacteristicsDescription,
  RealEstateAdCharacteristicsDescriptionDetailFeatures,
  SellerDetails,
  LocationsCodes,
} from 'src/database/entities';
import { OperationTypes, PropertyTypes } from '.';

export interface RealEstateAdEntity {
  code: string;
  description?: string;
  url?: string;
  roomCount?: string;
  bathroomCount?: string;
  floor?: string;
  isAuction?: boolean;
  updated?: boolean;
  premiseArea?: string;
  promoName?: string;
  plotOfLandArea?: string;
  premiseLivingArea?: string;
  deepLink?: string;
  address?: string;
  seller?: Seller;
  locationCode?: LocationsCodes;
  videos?: RealEstateVideo[];
  images?: RealEstateImage[];
  virtual3DTours?: RealEstateVirtual3DTour[];
  state?: RealEstateAdStates;
  history?: RealEstateAdHistory[];
  extendedType?: RealEstateExtendedTypes;
  type?: RealEstateTypes;
  detailedType?: RealEstateDetailedTypes;
  district?: Districts;
  neighborhood?: Neighborhoods;
  municipality?: Municipalities;
  operation?: RealEstateOperationTypes;
  features?: RealEstateFeatures;
  labels?: RealEstateLabels[];
  suggestedText?: RealEstateSuggestedText;
  status?: RealEstateStatuses;
  energyCertification?: RealEstateEnergyCertification;
  housingFurnitures?: RealEstateHousingFurnitures;
  homeType?: RealEstateHomeTypes;
  promotionProperties?: RealEstateAd[];
  promotion?: RealEstateAd;
  promotionType?: RealEstateAdPromotionTypes;
  characteristicsDescriptions: RealEstateAdCharacteristicsDescription[];
}

export interface RealEstateAdCharacteristicsDescriptionDetailFeaturesKeysEntity {
  key?: string;
  characteristicsDescriptionDetailFeatures?: RealEstateAdCharacteristicsDescriptionDetailFeatures[];
}

export interface RealEstateAdCharacteristicsDescriptionTitlesEntity {
  title?: string;
  characteristicsDescriptions?: RealEstateAdCharacteristicsDescription[];
}

export interface RealEstateAdCharacteristicsDescriptionKeysEntity {
  key?: string;
  characteristicsDescriptions?: RealEstateAdCharacteristicsDescription[];
}

export interface RealEstateAdCharacteristicsDescriptionDetailFeaturesEntity {
  key?: RealEstateAdCharacteristicsDescriptionDetailFeaturesKeysEntity;
  phrase?: string;
  characteristicsDescription?: RealEstateAdCharacteristicsDescription;
}

export interface RealEstateAdCharacteristicsDescriptionEntity {
  key?: RealEstateAdCharacteristicsDescriptionKeysEntity;
  title?: RealEstateAdCharacteristicsDescriptionTitlesEntity;
  detailFeatures?: RealEstateAdCharacteristicsDescriptionDetailFeaturesEntity[];
  realEstateAd?: RealEstateAdEntity;
}

export interface RealEstateAdPromotionTypesEntity {
  type: string;
  realEstateAds?: RealEstateAd[];
}

export interface RealEstateAdHistoryEntity {
  price: number;
  date?: Date;
  isActive?: boolean;
  realEstateAd?: RealEstateAd;
}

export interface RealEstateAdStatesEntity {
  state: string;
  realEstateAds?: RealEstateAd[];
}

export interface RealEstateDetailedSubTypesEntity {
  type: string;
  realEstateDetailedTypes?: RealEstateDetailedTypes[];
}

export interface RealEstateDetailedTypesEntity {
  type: string;
  subType?: RealEstateDetailedSubTypes;
  realEstateAds?: RealEstateAd[];
}

export interface RealEstateEnergyCertificationEntity {
  text?: string;
  realEstateAd?: RealEstateAdEntity;
  energyConsumption?: RealEstateEnergyConsumption | RealEstateEnergyConsumptionEntity;
  title?: RealEstateEnergyCertificationTitles;
}

export interface RealEstateEnergyCertificationTitlesEntity {
  title: string;
  realEstateEnergyCertifications?: RealEstateEnergyCertification[];
}

export interface RealEstateEnergyConsumptionEntity {
  prefix?: string;
  energyCertification?: RealEstateEnergyCertification;
  type?: RealEstateEnergyConsumptionTypes;
}

export interface RealEstateEnergyConsumptionTypesEntity {
  type: string;
  energyConsumption?: RealEstateEnergyConsumption[];
}

export interface RealEstateExtendedTypesEntity {
  type: string;
  realEstateAds?: RealEstateAd[];
}

export interface RealEstateFeaturesEntity {
  hasParkingSpace?: boolean;
  isParkingSpaceIncludedInPrice?: boolean;
  hasTerrace?: boolean;
  hasLift?: boolean;
  hasBoxRoom?: boolean;
  hasGarden?: boolean;
  hasSwimmingPool?: boolean;
  hasAirConditioning?: boolean;
  realEstateAd?: RealEstateAdEntity;
}

export interface RealEstateHomeTypesEntity {
  type: string;
  realEstateAds?: RealEstateAd[];
}

export interface RealEstateHousingFurnituresEntity {
  name: string;
  realEstateAds?: RealEstateAd[];
}

export interface RealEstateImageEntity {
  url: string;
  code?: string;
  deepLink?: string;
  realEstateAd?: RealEstateAd;
  tag?: RealEstateImageTags;
}

export interface RealEstateImageTagEntity {
  tag: string;
  images?: RealEstateImage[];
}

export interface RealEstateLabelEntity {
  name: string;
  text?: string;
  realEstateAds?: RealEstateAd[];
}

export interface RealEstateOperationTypesEntity {
  type: OperationTypes;
  realEstateAds?: RealEstateAd[];
  sellerDetails?: SellerDetails[];
}

export interface RealEstateStatusEntity {
  status: string;
  realEstateAd?: RealEstateAd[];
}

export interface RealEstateSuggestedTextEntity {
  subtitle?: string;
  title?: string;
  description?: string;
  realEstateAd?: RealEstateAd;
}

export interface RealEstateTypesEntity {
  type: PropertyTypes;
  realEstateAds?: RealEstateAd[];
  sellerDetails?: SellerDetails[];
}

export interface RealEstateVideoEntity {
  url: string;
  isProfessionalVideo?: boolean;
  thumbnail?: string;
  code?: string;
  deepLink?: string;
  realEstateAd?: RealEstateAd;
}

export interface RealEstateVirtual3DTourEntity {
  url: string;
  thumbnail?: string;
  realEstateAd?: RealEstateAd;
  category?: RealEstateVirtual3DTourCategories;
  type?: RealEstateVirtual3DTourTypes;
}

export interface RealEstateVirtual3DTourCategoriesEntity {
  name: string;
  propertyVirtual3DTours?: RealEstateVirtual3DTour[];
}

export interface RealEstateVirtual3DTourTypesEntity {
  type: string;
  propertyVirtual3DTours?: RealEstateVirtual3DTour[];
}
