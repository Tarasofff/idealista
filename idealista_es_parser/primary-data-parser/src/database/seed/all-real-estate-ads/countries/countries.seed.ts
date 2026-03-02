import { Injectable } from '@nestjs/common';
import { Seeder } from 'nestjs-seeder';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Countries } from 'src/database/entities';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { countries, DatabaseConnectionNames } from 'src/core/constants';

//ES
@Injectable()
export class CountriesSeeder implements Seeder {
  constructor(
    @InjectRepository(Countries, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly countriesRepository: Repository<Countries>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    try {
      for (const country of Object.values(countries)) {
        const existCountry = await this.countriesRepository.findOne({
          where: { name: country.name, code: country.code },
        });
        if (!existCountry) {
          await this.countriesRepository.save({ name: country.name, code: country.code });
        }
      }
    } catch (error) {
      this.loggerService.error(error, `Run countries seeder error`);
    }
  }

  async drop(): Promise<void> {}
}
