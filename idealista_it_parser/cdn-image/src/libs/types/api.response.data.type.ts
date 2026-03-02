export interface ApiDataMultimediaImage {
  url?: string;
  tag?: string;
}

export interface ApiDataMultimediaVideo {
  url?: string;
  thumbnail?: string;
  multimediaId?: number;
}

export interface ApiDataVirtual3DTour {
  url?: string;
  thumbnail?: string;
  category?: string;
}

export interface ApiDataContactPhone {
  phoneNumber?: string;
  formattedPhone?: string;
  prefix?: string;
  phoneNumberForMobileDialing?: string;
  nationalNumber?: boolean;
}

export interface ApiDataParkingSpace {
  hasParkingSpace?: boolean;
  isParkingSpaceIncludedInPrice?: boolean;
}

export interface ApiDataContactInfo {
  commercialName?: string;
  phone1?: ApiDataContactPhone;
  contactName?: string;
  userType?: string;
  agencyLogo?: string;
  contactMethod?: string;
  micrositeShortName?: string;
  totalAds?: number;
}

export interface ApiDataDetailedType {
  typology?: string;
  subTypology?: string;
}

export interface ApiDataSuggestedTexts {
  title?: string;
  subtitle?: string;
  description?: string;
}

export interface ApiDataPropertyHighlight {
  groupDescription?: string;
}

export interface ApiDataFeatures {
  hasTerrace?: boolean;
  hasBoxRoom?: boolean;
  hasGarden?: boolean;
  hasSwimmingPool?: boolean;
  hasAirConditioning?: boolean;
}

export interface ApiDataLabel {
  name?: string;
  text?: string;
}

export interface ApiDataRealEstateAd {
  propertyCode?: string;
  thumbnail?: string;
  externalReference?: string;
  numPhotos?: number;
  price?: number;
  priceInfo?: {
    price?: { amount?: number };
    transferPrice?: { amount?: number };
    description?: string;
  };
  propertyType?: string;
  operation?: string;
  size?: number;
  promoName?: string;
  rooms?: number;
  floor?: number;
  bathrooms?: number;
  address?: string;
  district: string;
  neighborhood: string;
  hasLift?: boolean;
  province?: string;
  municipality?: string;
  country?: string;
  locationId?: string;
  latitude?: number;
  longitude?: number;
  showAddress?: boolean;
  url?: string;
  description?: string;
  hasVideo?: boolean;
  status?: string;
  labels?: ApiDataLabel[];
  newDevelopment?: boolean;
  favourite?: boolean;
  features?: ApiDataFeatures;
  newProperty?: boolean;
  multimedia?: {
    images?: ApiDataMultimediaImage[];
    videos?: ApiDataMultimediaVideo[];
    virtual3DTours?: ApiDataVirtual3DTour[];
  };
  contactInfo?: ApiDataContactInfo;
  parkingSpace?: ApiDataParkingSpace;
  priceByArea?: number;
  detailedType?: ApiDataDetailedType;
  suggestedTexts?: ApiDataSuggestedTexts;
  hasPlan?: boolean;
  has3DTour?: boolean;
  has360?: boolean;
  hasStaging?: boolean;
  highlight?: ApiDataPropertyHighlight;
  visualHighlight?: boolean;
  urgentVisualHighlight?: boolean;
  preferenceHighlight?: boolean;
  topHighlight?: boolean;
  topNewDevelopment?: boolean;
  topPlus?: boolean;
}

export interface ApiDataSummary {
  elementList?: ApiDataRealEstateAd[];
  total?: number;
  totalPages?: number;
  actualPage?: number;
  itemsPerPage?: number;
  numPaginations?: number;
  summary?: string[];
  filter?: {
    locationName?: string;
  };
  alertName?: string;
  totalAppliedFilters?: number;
  lowerRangePosition?: number;
  upperRangePosition?: number;
  paginable?: boolean;
}

export interface ApiError {
  httpStatus?: number;
  message?: string;
}
