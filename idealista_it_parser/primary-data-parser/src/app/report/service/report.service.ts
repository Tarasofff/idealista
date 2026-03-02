import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { DefaultAdStates } from 'src/app/ads/constants';
import { TelegramLoggerService } from 'src/app/logger/service/telegram-logger/telegram.logger.service';
import { Countries, RealEstateAd, Seller, SellerContacts } from 'src/database/entities';
import { DatabaseConnectionNames, countryCode } from 'src/core/constants';
import { TotalSummaryReport } from 'src/libs/types';
import { Repository, Not } from 'typeorm';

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

  private async getActiveRealEstateAdCount() {
    return this.realEstateAdRepository.count({
      where: { state: { state: Not(DefaultAdStates.INACTIVE) } },
      relations: { state: true },
    });
  }

  //TODO snake case
  private async getNewRealEstateAdsCountByTime(date: Date) {
    return this.realEstateAdRepository.createQueryBuilder().where('"createdAt" >= :date', { date }).getCount();
  }

  private async getInactiveRealEstateAdCount() {
    return this.realEstateAdRepository.count({
      where: { state: { state: DefaultAdStates.INACTIVE } },
      relations: { state: true },
    });
  }

  private async getNewSellersCountByTime(date: Date) {
    return this.sellerRepository.createQueryBuilder().where('"createdAt" >= :date', { date }).getCount();
  }

  private async getNewSellersContactsCountByTime(date: Date) {
    return this.sellerContactsRepository.createQueryBuilder().where('"createdAt" >= :date', { date }).getCount();
  }

  private async getTotalSummaryReport(reportInterval: Date): Promise<TotalSummaryReport> {
    const activeAdsCount = await this.getActiveRealEstateAdCount();
    const inactiveAdsCount = await this.getInactiveRealEstateAdCount();
    const { name } = await this.getCountry(countryCode);

    const newAdsCount = await this.getNewRealEstateAdsCountByTime(reportInterval);
    const newSellersCount = await this.getNewSellersCountByTime(reportInterval);
    const newSellersContactsCount = await this.getNewSellersContactsCountByTime(reportInterval);

    return {
      activeAdsCount,
      inactiveAdsCount,
      newAdsCount,
      newSellersCount,
      newSellersContactsCount,
      country: name,
    };
  }

  @Cron(CronExpression.EVERY_DAY_AT_9AM)
  async sendReport() {
    const reportInterval = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const report = await this.getTotalSummaryReport(reportInterval);
    this.telegramLoggerService.sendReport(report);
  }
}
