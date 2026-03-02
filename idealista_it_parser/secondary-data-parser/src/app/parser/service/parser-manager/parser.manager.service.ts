import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { AdsProcessed, RealEstateAd, Worker } from 'src/database/entities';
import { DatabaseConnectionNames } from 'src/core/constants';
import helpers from 'src/core/helpers';
import { Repository, IsNull, MoreThan } from 'typeorm';

@Injectable()
export class ParserManagerService {
  constructor(
    @InjectRepository(AdsProcessed, DatabaseConnectionNames.SECONDARY)
    private readonly adsProcessedRepository: Repository<AdsProcessed>,
    @InjectRepository(RealEstateAd, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdRepository: Repository<RealEstateAd>,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async setAdsForUpdate() {
    let id: number = null;
    const where = { updated: false, isActive: true };

    for (;;) {
      try {
        await helpers.delay(1000);
        const ad = await this.realEstateAdRepository.findOne({
          where: id ? { id: MoreThan(id), ...where } : where,
          order: { id: 'ASC' },
        });
        if (ad) {
          const adProcessed = await this.adsProcessedRepository.findOne({ where: { adId: ad.id } });
          if (!adProcessed) {
            await this.adsProcessedRepository.save({ adId: ad.id });
          }

          id = ad.id;
        } else {
          id = null;
          await helpers.delay(180000);
        }
      } catch (error) {
        await helpers.delay(30000);
        this.loggerService.error(error, `Set ad id: ${id} to update error`);
      }
    }
  }

  async deleteAdProcessed(id: number) {
    await this.adsProcessedRepository.delete({ id });
  }

  async getAdProcessed(workerId: number) {
    return this.adsProcessedRepository.manager.transaction(async (transaction) => {
      const lockQuery = `LOCK TABLE ${DatabaseConnectionNames.SECONDARY}.${this.adsProcessedRepository.metadata.tableName} IN SHARE UPDATE EXCLUSIVE MODE`;
      await transaction.query(lockQuery);

      const adInProcess = await transaction.findOne(AdsProcessed, {
        where: { worker: { id: workerId } },
        order: { id: 'ASC' },
        relations: { worker: true },
      });
      if (adInProcess) return adInProcess;

      const adProcessed = await transaction.findOne(AdsProcessed, {
        where: { worker: IsNull() },
        order: { id: 'ASC' },
        relations: { worker: true },
      });

      if (adProcessed) {
        const worker = await transaction.findOne(Worker, { where: { id: workerId } });

        await transaction.save(AdsProcessed, { id: adProcessed.id, worker });
        return transaction.findOne(AdsProcessed, { where: { id: adProcessed.id } });
      }
    });
  }
}
