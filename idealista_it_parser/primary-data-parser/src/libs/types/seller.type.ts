import {
  RealEstateAd,
  RealEstateOperationTypes,
  RealEstateTypes,
  Seller,
  SellerAddress,
  SellerContacts,
  SellerDetails,
  SellerTypes,
} from 'src/database/entities';

export interface SellerEntity {
  commercialName?: string;
  contacts?: SellerContacts[];
  code: string;
  realEstateAd?: RealEstateAd[];
  address?: SellerAddress;
  details?: SellerDetails;
  type?: SellerTypes;
}

export interface SellerAddressEntity {
  streetName?: string;
  streetNumber?: string;
  locationName: string;
  postalCode?: string;
  seller?: Seller;
}

export interface MoreSellerDetailsAddress {
  streetName?: string;
  streetNumber?: number;
  locationName?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
}

export interface MoreSellerDetailsContactInfo {
  phone?: string;
  showContactButton?: boolean;
  address?: MoreSellerDetailsAddress;
  proAgent?: boolean;
}

export interface MoreSellerDetailsTrademarks {
  mainTrademark?: string;
  mainTrademarkName?: string;
}

export interface MoreSellerDetailsMultimedias {
  mainImage?: string;
  brandingLogo?: string;
  trademarks?: MoreSellerDetailsTrademarks;
}

export interface MoreSellerDetailsCorporateVideo {
  url?: string;
  thumbnail?: string;
}

export interface MoreSellerDetailsCorporatePhrase {
  text?: string;
  autoTranslated?: boolean;
}

export interface MoreSellerDetails {
  shortName?: string;
  licenseCode?: string;
  activeSinceYear?: string;
  commercialName?: string;
  agencyWebUrl?: string;
  slogan?: string;
  defaultTypology?: string;
  defaultOperation?: string;
  contactInfo?: MoreSellerDetailsContactInfo;
  multimedias?: MoreSellerDetailsMultimedias;
  total?: number;
  commercialDataId?: number;
  hasChatEnabled?: boolean;
  micrositeLeadAllowed?: boolean;
  corporateVideo?: MoreSellerDetailsCorporateVideo;
  corporatePhrase?: MoreSellerDetailsCorporatePhrase;
}

export interface SellerDetailsEntity {
  corporatePhrase?: string;
  corporateVideoUrl?: string;
  licenseCode?: string;
  agencyLogo?: string;
  externalReference?: string;
  isBank?: boolean;
  professional?: boolean;
  agencyUrl?: string;
  seller?: Seller;
  mainTrademarkUrl?: string;
  mainImageUrl?: string;
  commercialDataCode?: string;
  activeSinceYear?: string;
  defaultTypology?: RealEstateTypes;
  defaultOperation?: RealEstateOperationTypes;
}

export interface SellerTypesEntity {
  type: string;
  sellers?: Seller[];
}

export interface SellerContactEntity {
  name: string;
  phone: string;
  seller?: Seller;
  realEstateAd?: RealEstateAd[];
}
