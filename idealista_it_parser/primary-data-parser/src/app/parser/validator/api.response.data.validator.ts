import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiDataRealEstateAd, ApiDataSummary } from 'src/libs/types';

export class ApiResponseAdValidator {
  constructor(propertyCode: string, country: string, province: string, municipality: string) {
    this.propertyCode = propertyCode;
    this.country = country;
    this.province = province;
    this.municipality = municipality;
  }

  @IsNotEmpty()
  @IsString()
  propertyCode: string;

  @IsNotEmpty()
  @IsString()
  country: string;

  @IsNotEmpty()
  @IsString()
  province: string;

  @IsNotEmpty()
  @IsString()
  municipality: string;
}

export class ApiResponseLocationsValidator {
  constructor(divisible: boolean) {
    this.divisible = divisible;
  }

  @IsNotEmpty()
  @IsBoolean()
  divisible: boolean;
}

export class ApiResponseElementListValidator {
  constructor(data: ApiDataSummary) {
    this.totalPages = data?.totalPages;
    this.actualPage = data?.actualPage;
    this.elementList = data?.elementList;
  }

  @IsNumber()
  totalPages: number;

  @IsNumber()
  actualPage: number;

  @IsArray()
  elementList: ApiDataRealEstateAd[];
}
