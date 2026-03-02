import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Locations } from 'src/database/entities';
import { DatabaseConnectionNames, countries } from 'src/core/constants';
import { Repository } from 'typeorm';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Locations, DatabaseConnectionNames.PRIMARY)
    private readonly locationsRepository: Repository<Locations>,
  ) { }
  
    //ES
    private getCountryCodeByLocationId = (id: string) => {
      return id.includes(countries.ANDORRA.locationId) ? countries.ANDORRA.code : countries.SPAIN.code;
    };
  

  async save(locationCode: string) {
    const location = await this.locationsRepository.findOne({ where: { locationCode } });
    if (!location) {
      const countryCode = this.getCountryCodeByLocationId(locationCode);
      const newLocation = this.locationsRepository.create({ locationCode, countryCode, isActive: true });
      await this.locationsRepository.save(newLocation);
    } else if (!location.isActive) {
      await this.locationsRepository.save({ id: location.id, isActive: true });
    }
  }
}
