import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seeder } from 'nestjs-seeder';
import { Locations } from 'src/database/entities';
import { Repository } from 'typeorm';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { DatabaseConnectionNames } from 'src/core/constants';
import locations from '../../../../libs/static/locations/idealista-locations.json';

@Injectable()
export class LocationsSeeder implements Seeder {
  constructor(
    @InjectRepository(Locations, DatabaseConnectionNames.PRIMARY)
    private readonly locationsRepository: Repository<Locations>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    try {
      for (const location of locations) {
        const existLocation = await this.locationsRepository.findOne({
          where: { locationCode: location.locationCode },
        });
        if (!existLocation) {
          await this.locationsRepository.save({
            locationCode: location.locationCode,
            countryCode: location.countryCode,
          });
        }
      }
    } catch (error) {
      this.loggerService.error(error, 'Locations seed error');
    }
  }

  async drop(): Promise<void> {}
}
