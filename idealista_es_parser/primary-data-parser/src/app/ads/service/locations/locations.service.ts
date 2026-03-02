import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DefaultAdStates } from 'src/app/ads/constants';
import { Countries, Districts, LocationsCodes, Municipalities, Neighborhoods, Provinces } from 'src/database/entities';
import { DatabaseConnectionNames, countries, countryCode } from 'src/core/constants';
import { LocationsChain, ApiDataRealEstateAd } from 'src/libs/types';
import { FindOptionsWhere, Not, Repository } from 'typeorm';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Countries, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly countriesRepository: Repository<Countries>,
    @InjectRepository(Provinces, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly provincesRepository: Repository<Provinces>,
    @InjectRepository(Municipalities, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly municipalitiesRepository: Repository<Municipalities>,
    @InjectRepository(Districts, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly districtsRepository: Repository<Districts>,
    @InjectRepository(Neighborhoods, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly neighborhoodsRepository: Repository<Neighborhoods>,
    @InjectRepository(LocationsCodes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly locationsCodesRepository: Repository<LocationsCodes>,
  ) {}

  private async findOrSaveCountry(where: FindOptionsWhere<Countries>) {
    return this.countriesRepository.findOne({ where });
  }

  getCountryCodeByLocationId = (id: string) => {
    //ES
    return id.includes(countries.ANDORRA.locationId) ? countries.ANDORRA.code : countries.SPAIN.code;
  };

  private async findOrSaveProvince(name: string, country: Countries) {
    const province = await this.provincesRepository.findOne({
      where: { name, country: { id: country.id } },
      relations: { country: true },
    });
    if (province) return province;
    return this.provincesRepository.save({ name, country });
  }

  private async findOrSaveMunicipality(name: string, province: Provinces) {
    const municipality = await this.municipalitiesRepository.findOne({
      where: { name, province: { id: province.id } },
      relations: { province: true },
    });
    if (municipality) return municipality;
    return this.municipalitiesRepository.save({ name, province });
  }

  private async findOrSaveDistrict(name: string, municipality: Municipalities) {
    const district = await this.districtsRepository.findOne({
      where: { name, municipality: { id: municipality.id } },
      relations: { municipality: true },
    });
    if (district) return district;
    return this.districtsRepository.save({ name, municipality });
  }

  private async findOrSaveNeighborhood(name: string, district: Districts) {
    const neighborhood = await this.neighborhoodsRepository.findOne({
      where: { name, district: { id: district.id } },
      relations: { district: true },
    });
    if (neighborhood) return neighborhood;
    return this.neighborhoodsRepository.save({ name, district });
  }

  async saveLocationsChain(
    apiAdProvince: string,
    apiAdMunicipality: string,
    apiAdDistrict: string,
    apiAdNeighborhood: string,
    locationId: string, //ES
  ): Promise<LocationsChain> {
    const countryCode = this.getCountryCodeByLocationId(locationId); //ES

    const country = await this.findOrSaveCountry({ code: countryCode });
    const province = await this.findOrSaveProvince(apiAdProvince, country);
    const municipality = await this.findOrSaveMunicipality(apiAdMunicipality, province);

    let district: Districts = null;
    let neighborhood: Neighborhoods = null;

    if (apiAdDistrict) {
      district = await this.findOrSaveDistrict(apiAdDistrict, municipality);
      if (apiAdNeighborhood) {
        neighborhood = await this.findOrSaveNeighborhood(apiAdNeighborhood, district);
      }
    }

    return { municipality, district, neighborhood };
  }

  async findRealEstateAdsByLocationCode(code: string, countryCode: string) {
    return this.locationsCodesRepository.findOne({
      where: {
        code,
        country: { code: countryCode },
        realEstateAds: { isActive: false, state: { state: Not(DefaultAdStates.INACTIVE) } },
      },
      select: { realEstateAds: { id: true } },
      relations: { country: true, realEstateAds: { state: true } },
    });
  }

  async findOrSaveLocationCode(code: string, countryCode: string) {
    const existLocationCode = await this.locationsCodesRepository.findOne({
      where: { code, country: { code: countryCode } },
      relations: { country: true },
    });
    if (existLocationCode) return existLocationCode;
    const country = await this.countriesRepository.findOne({ where: { code: countryCode } });
    return this.locationsCodesRepository.save({ country, code });
  }
}
