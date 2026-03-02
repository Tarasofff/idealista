import { RealEstateImage, Districts, Neighborhoods, Municipalities, RealEstateAd } from 'src/database/entities';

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
  images?: RealEstateImage[];
  district?: Districts;
  neighborhood?: Neighborhoods;
  municipality?: Municipalities;
  promotionProperties?: RealEstateAd[];
  promotion?: RealEstateAd;
}

export interface RealEstateImageEntity {
  url: string;
  code?: string;
  deepLink?: string;
  realEstateAd?: RealEstateAd;
}

export interface RealEstateVideoEntity {
  url: string;
  isProfessionalVideo?: boolean;
  thumbnail?: string;
  code?: string;
  deepLink?: string;
  realEstateAd?: RealEstateAd;
}
