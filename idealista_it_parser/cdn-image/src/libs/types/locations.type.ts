import { Countries, Districts, Municipalities, Neighborhoods, Provinces, RealEstateAd } from 'src/database/entities';

export interface CountryEntity {
  name: string;
  code: string;
  provinces?: Provinces[];
}

export interface ProvinceEntity {
  name: string;
  country: Countries;
  municipality?: Municipalities[];
}

export interface MunicipalityEntity {
  name: string;
  province: Provinces;
  district?: Districts[];
  realEstateAds?: RealEstateAd[];
}

export interface LocationsCodesEntity {
  code: string;
  country?: Countries;
  realEstateAds?: RealEstateAd[];
}

export interface DistrictEntity {
  name: string;
  municipality: MunicipalityEntity;
  realEstateAds?: RealEstateAd[];
  neighborhoods?: Neighborhoods[];
}

export interface NeighborhoodEntity {
  name: string;
  district: DistrictEntity;
  realEstateAds?: RealEstateAd[];
}

export interface LocationsChain {
  municipality: Municipalities;
  district: Districts;
  neighborhood: Neighborhoods;
}

export interface ApiLocation {
  name?: string;
  divisible?: boolean;
  type?: string;
  locationId?: string;
  subType?: string;
  suggestedLocationId?: number;
  zoiId?: string;
  subTypeText?: string;
  total?: number;
}

export interface ApiLocationsResponse {
  locations?: ApiLocation[];
  total?: number;
}
