import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { DefaultAdStates } from 'src/app/ads/constants';
import { TelegramLoggerService } from 'src/app/logger/service/telegram-logger/telegram.logger.service';
import { DatabaseConnectionNames, countries } from 'src/core/constants';
import { Countries, RealEstateAd, Seller, SellerContacts } from 'src/database/entities';
import { TotalSummaryReport } from 'src/libs/types';
import { Repository, Not, MoreThanOrEqual } from 'typeorm';

@Injectable()
export class ReportService {
  constructor(
    @InjectRepository(RealEstateAd, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdRepository: Repository<RealEstateAd>,
    @InjectRepository(Seller, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerRepository: Repository<Seller>,
    @InjectRepository(SellerContacts, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerContactsRepository: Repository<SellerContacts>,
    @InjectRepository(Countries, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly countriesRepository: Repository<Countries>,
    private readonly telegramLoggerService: TelegramLoggerService,
  ) {}

  private async getCountry(countryCode: string) {
    return this.countriesRepository.findOne({ where: { code: countryCode } });
  }

  private async getActiveRealEstateAdCount(countryCode: string) {
    //ES
    return this.realEstateAdRepository.count({
      where: {
        state: { state: Not(DefaultAdStates.INACTIVE) },
        municipality: { province: { country: { code: countryCode } } },
      },
      relations: { state: true, municipality: { province: { country: true } } },
    });
  }

  private async getNewRealEstateAdsCountByTime(date: Date, countryCode: string) {
    //ES
    return this.realEstateAdRepository.count({
      relations: { municipality: { province: { country: true } } },
      where: { createdAt: MoreThanOrEqual(date), municipality: { province: { country: { code: countryCode } } } },
    });
  }

  private async getInactiveRealEstateAdCount(countryCode: string) {
    //ES
    return this.realEstateAdRepository.count({
      where: {
        state: { state: DefaultAdStates.INACTIVE },
        municipality: { province: { country: { code: countryCode } } },
      },
      relations: { state: true, municipality: { province: { country: true } } },
    });
  }

  private async getNewSellersCountByTime(date: Date, countryCode: string) {
    //ES
    return this.sellerRepository.count({
      where: {
        createdAt: MoreThanOrEqual(date),
        contacts: { realEstateAd: { municipality: { province: { country: { code: countryCode } } } } },
      },
      relations: { contacts: { realEstateAd: { municipality: { province: { country: true } } } } },
    });
  }

  private async getNewSellersContactsCountByTime(date: Date, countryCode: string) {
    //ES
    return this.sellerContactsRepository.count({
      where: {
        createdAt: MoreThanOrEqual(date),
        realEstateAd: { municipality: { province: { country: { code: countryCode } } } },
      },
      relations: { realEstateAd: { municipality: { province: { country: true } } } },
    });
  }

  private async getTotalSummaryReport(reportInterval: Date, countryCode: string): Promise<TotalSummaryReport> {
    //ES
    const activeAdsCount = await this.getActiveRealEstateAdCount(countryCode);
    const inactiveAdsCount = await this.getInactiveRealEstateAdCount(countryCode);
    const { name } = await this.getCountry(countryCode);

    const newAdsCount = await this.getNewRealEstateAdsCountByTime(reportInterval, countryCode);
    const newSellersCount = await this.getNewSellersCountByTime(reportInterval, countryCode);
    const newSellersContactsCount = await this.getNewSellersContactsCountByTime(reportInterval, countryCode);

    return {
      activeAdsCount,
      inactiveAdsCount,
      newAdsCount,
      newSellersCount,
      newSellersContactsCount,
      country: name,
    };
  }

  @Cron(CronExpression.EVERY_DAY_AT_9AM) //ES
  async sendReport() {
    const reportInterval = new Date(Date.now() - 24 * 60 * 60 * 1000);
    for (const country of Object.values(countries)) {
      const report = await this.getTotalSummaryReport(reportInterval, country.code);
      this.telegramLoggerService.sendReport(report);
    }
  }
}
