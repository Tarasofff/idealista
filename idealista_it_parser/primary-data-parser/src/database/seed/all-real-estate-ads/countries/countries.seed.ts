import { Injectable } from '@nestjs/common';
import { Seeder } from 'nestjs-seeder';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Countries } from 'src/database/entities';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { DatabaseConnectionNames, country, countryCode } from 'src/core/constants';

@Injectable()
export class CountriesSeeder implements Seeder {
  constructor(
    @InjectRepository(Countries, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly countriesRepository: Repository<Countries>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async seed(): Promise<void> {
    try {
      const existCountry = await this.countriesRepository.findOne({ where: { name: country, code: countryCode } });
      if (!existCountry) {
        await this.countriesRepository.save({ name: country, code: countryCode });
      }
    } catch (error) {
      this.loggerService.error(error, `Run countries seeder error`);
    }
  }

  async drop(): Promise<void> {}
}
