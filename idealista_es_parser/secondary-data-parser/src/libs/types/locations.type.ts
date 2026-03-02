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
