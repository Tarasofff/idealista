export interface ApiDataMultimediaImage {
  url?: string;
  tag?: string;
  localizedName?: string;
  multimediaId?: number;
  deeplinkUrl?: string;
}

export interface ApiDataMultimediaVideo {
  url?: string;
  isProfessionalVideo?: boolean;
  thumbnail?: string;
  multimediaId?: number;
  deeplinkUrl?: string;
}

export interface ApiDataVirtual3DTour {
  url?: string;
  tourType?: string;
  creationDate?: number;
  thumbnail?: string;
  category?: string;
}

export interface ApiDataUbication {
  title?: string;
  latitude?: number;
  longitude?: number;
  hasHiddenAddress?: boolean;
  administrativeAreaLevel2?: string;
  administrativeAreaLevel1?: string;
  locationId?: string;
  administrativeAreaLevel1Id?: string;
  locationName?: string;
}

export interface ApiDataPhoneInfo {
  phoneNumber?: string;
  formattedPhone?: string;
  prefix?: string;
  phoneNumberForMobileDialing?: string;
  nationalNumber?: boolean;
  formattedPhoneWithPrefix?: string;
}

export interface ApiDataAddress {
  streetName?: string;
  streetNumber?: number;
  locationName?: string;
  postalCode?: string;
}

export interface ApiDataCorporateVideo {
  thumbnail?: string;
  url?: string;
}

export interface ApiDataCorporatePhrase {
  text?: string;
  autoTranslated?: boolean;
}

export interface ApiDataDetailFeatures {
  key?: string;
  phrase?: string;
}

export interface ApiDataCharacteristicsDescription {
  key?: string;
  title?: string;
  detailFeatures?: ApiDataDetailFeatures[];
}

export interface ApiDataComment {
  propertyComment?: string;
  autoTranslated?: boolean;
  language?: string;
  defaultLanguage?: boolean;
}

export interface ApiDataEnergyConsumption {
  prefix?: string;
  type?: string;
}

export interface ApiDataEnergyCertification {
  title?: string;
  text?: string;
  energyConsumption?: ApiDataEnergyConsumption;
}

export interface ApiDataModificationDate {
  value?: number;
  text?: string;
}

export interface ApiDataMoreCharacteristics {
  modificationDate?: number;
  roomNumber?: number;
  chaletType?: string;
  bathNumber?: number;
  plotOfLand?: number;
  isAuction?: boolean;
  housingFurnitures?: string;
  constructedArea?: number;
  usableArea?: number;
  agencyIsABank?: boolean;
  energyCertificationType?: string;
  status?: string;
}

export interface ApiDataTranslatedTexts {
  floorNumberDescription?: string;
  layoutDescription?: string;
  characteristicsDescriptions?: ApiDataCharacteristicsDescription[];
}

export interface ApiDataContactInfo {
  commercialName?: string;
  phone1?: ApiDataPhoneInfo;
  contactName?: string;
  externalReference?: string;
  userType?: string;
  agencyLogo?: string;
  contactMethod?: string;
  micrositeShortName?: string;
  address?: ApiDataAddress;
  inVirtualMicrosite?: boolean;
  licenseCode?: string;
  agencyIsABank?: boolean;
  sharedSeekerProfile?: boolean;
  corporateVideo?: ApiDataCorporateVideo;
  corporatePhrase?: ApiDataCorporatePhrase;
  totalAds?: number;
  chatEnabled?: boolean;
  professional?: boolean;
  agentInfo?: {
    name?: string;
    proAgent?: boolean;
  };
}

export interface ApiDataSuggestedTexts {
  title?: string;
  subtitle?: string;
  description?: string;
}

export interface ApiDataDetailedType {
  typology?: string;
  subTypology?: string;
}

export interface ApiDataLabel {
  name?: string;
  text?: string;
}

export interface Promotion {
  promotionId?: number;
  name?: string;
  description?: string;
  price?: number;
  promotionType?: string;
}

export interface ApiDataRealEstateAd {
  adid?: number;
  price?: number;
  priceInfo?: {
    amount?: number;
    description?: string;
  };
  operation?: string;
  propertyType?: string;
  extendedPropertyType?: string;
  homeType?: string;
  state?: string;
  promotion?: Promotion;
  multimedia?: {
    images?: ApiDataMultimediaImage[];
    videos?: ApiDataMultimediaVideo[];
    virtualTourImages?: any[];
    virtual3DTours?: ApiDataVirtual3DTour[];
  };
  propertyComment?: string;
  ubication?: ApiDataUbication;
  country?: string;
  contactInfo?: ApiDataContactInfo;
  moreCharacteristics?: ApiDataMoreCharacteristics;
  translatedTexts?: ApiDataTranslatedTexts;
  suggestedTexts?: ApiDataSuggestedTexts;
  detailedType?: ApiDataDetailedType;
  comments?: ApiDataComment[];
  detailWebLink?: string;
  energyCertification?: ApiDataEnergyCertification;
  allowsCounterOffers?: boolean;
  allowsRemoteVisit?: boolean;
  allowsMortgageSimulator?: boolean;
  allowsProfileQualification?: boolean;
  tracking?: {
    isSuitableForRecommended?: boolean;
    commercialDataId?: number;
  };
  link?: {
    url?: string;
  };
  has360VHS?: boolean;
  labels?: ApiDataLabel[];
  showSuggestedPrice?: boolean;
  allowsRecommendation?: boolean;
  modificationDate?: ApiDataModificationDate;
}

export interface ApiInactiveAdData {
  ad?: {
    adid?: number | null;
    size?: number | null;
    price?: number | null;
    tracking?: {
      stateCode?: string | null;
      commercialDataId?: number | null;
      unsubscriptionId?: number | null;
      isSuitableForRecommended?: boolean | null;
    } | null;
    operation?: string | null;
    locationId?: string | null;
    contactInfo?: ApiDataContactInfo;
    locationText?: string | null;
    propertyType?: string | null;
    suggestedTitle?: string | null;
    translatedTexts?: ApiDataTranslatedTexts;
    deactivationReason?: string | null;
    allowsRecommendation?: boolean | null;
    lastDeactivationDate?: number | null;
  };
  message?: string | null;
  httpStatus?: number | null;
}

export interface ApiError {
  httpStatus?: number;
  message?: string;
}
