import { Injectable } from '@nestjs/common';
import {
  AdsProcessed,
  LocationProcessed,
  Locations,
  LocationsCodes,
  Worker,
  RealEstateAd,
  SearchCombinationsProcessed,
} from 'src/database/entities';
import { InjectRepository } from '@nestjs/typeorm';
import { DatabaseConnectionNames } from 'src/core/constants';
import { EntityManager, LessThan, MoreThan, Repository } from 'typeorm';
import { SearchCombination, SearchCombinationsProcessedEntity } from 'src/libs/types';
import { Cron, CronExpression } from '@nestjs/schedule';
import { AdsService } from 'src/app/ads/service/ads/ads.service';
import { LocationsService } from 'src/app/ads/service/locations/locations.service';
import { searchCombinationsExclusions } from '../../constants';

@Injectable()
export class ParserManagerService {
  constructor(
    @InjectRepository(SearchCombinationsProcessed, DatabaseConnectionNames.PRIMARY)
    private readonly searchCombinationsProcessedRepository: Repository<SearchCombinationsProcessed>,
    private readonly adsService: AdsService,
    @InjectRepository(LocationProcessed, DatabaseConnectionNames.PRIMARY)
    private readonly locationProcessedRepository: Repository<LocationProcessed>,
    @InjectRepository(AdsProcessed, DatabaseConnectionNames.HISTORY)
    private readonly adsProcessedHistoryRepository: Repository<AdsProcessed>,
    private readonly locationsService: LocationsService,
    @InjectRepository(LocationsCodes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly locationsCodesRepository: Repository<LocationsCodes>,
    @InjectRepository(RealEstateAd, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdRepository: Repository<RealEstateAd>,
    @InjectRepository(Locations, DatabaseConnectionNames.PRIMARY)
    private readonly locationsRepository: Repository<Locations>,
  ) {}

  private async getFilteredSearchCombinations(): Promise<SearchCombination[]> {
    const realEstateTypes = await this.adsService.findAllRealEstateTypes();
    const realEstateOperationTypes = await this.adsService.findAllRealEstateOperationTypes();

    const combinations: SearchCombination[] = [];

    realEstateTypes.forEach((propertyType) => {
      realEstateOperationTypes.forEach((operation) => {
        const excluded = searchCombinationsExclusions.some(
          (exclusion) => exclusion.propertyType === propertyType.type && exclusion.operation === operation.type,
        );

        if (!searchCombinationsExclusions.length || !excluded) {
          combinations.push({
            propertyType: propertyType.type,
            operation: operation.type,
          });
        }
      });
    });

    return combinations;
  }

  async setInactiveLocation(locationProcessedId: number) {
    const locationProcessed = await this.locationProcessedRepository.findOne({
      where: { id: locationProcessedId },
      relations: { location: true },
    });
    return this.locationsRepository.save({ id: locationProcessed.location.id, isActive: false });
  }

  async initLocationsProcessed(transaction: EntityManager) {
    const workers = await transaction.find(Worker);

    for (const worker of workers) {
      const locationProcessed = await transaction.findOne(LocationProcessed, {
        where: { worker: { id: worker.id } },
        relations: { worker: true },
        order: { id: 'DESC' },
      });

      if (!locationProcessed) {
        const prevLocationProcessed = await transaction.findOne(LocationProcessed, {
          where: { worker: { id: LessThan(worker.id) } },
          relations: { location: true, worker: true },
          order: { id: 'DESC' },
        });

        const location = await transaction.findOne(Locations, {
          where: prevLocationProcessed ? { id: MoreThan(prevLocationProcessed.location.id) } : {},
          order: { id: 'ASC' },
        });

        await this.setInactiveRealEstateAdsOnLocation(location.locationCode);

        const combinations = await this.getFilteredSearchCombinations();
        await transaction.save(LocationProcessed, { combinations, location, worker });
      }
    }
  }

  async setInactiveRealEstateAdsOnLocation(locationCode: string) {
    const location = await this.locationsCodesRepository.findOne({ where: { code: locationCode } });
    if (location) {
      return this.realEstateAdRepository
        .createQueryBuilder()
        .update()
        .set({ isActive: false })
        .where('"locations_codes_id" = :id', { id: location.id })
        .execute();
    }
  }

  private async getNextLocationProcessed(workerId: number, transaction: EntityManager): Promise<LocationProcessed> {
    const lastLocationProcessed = await transaction.findOne(LocationProcessed, {
      where: {},
      order: { id: 'DESC' },
      relations: { location: true },
    });

    let nextLocation = await transaction.findOne(Locations, {
      where: { id: MoreThan(lastLocationProcessed.location.id), isActive: true },
      order: { id: 'ASC', countryCode: 'ASC' },
    });

    if (!nextLocation) {
      nextLocation = await transaction.findOne(Locations, {
        where: { isActive: true },
        order: { id: 'ASC', countryCode: 'ASC' },
      });
    }

    await this.setInactiveRealEstateAdsOnLocation(nextLocation.locationCode);

    const combinations = await this.getFilteredSearchCombinations();
    const worker = await transaction.findOne(Worker, {
      where: { id: workerId },
    });

    return transaction.save(LocationProcessed, { location: nextLocation, combinations, worker });
  }

  async getLastLocationProcessed(workerId: number): Promise<LocationProcessed> {
    return this.locationProcessedRepository.manager.transaction(async (transaction) => {
      const lockQuery = `LOCK TABLE ${DatabaseConnectionNames.PRIMARY}.${this.locationProcessedRepository.metadata.tableName} IN SHARE UPDATE EXCLUSIVE MODE`;
      await transaction.query(lockQuery);

      const locationProcessed = await transaction.findOne(LocationProcessed, {
        where: { worker: { id: workerId } },
        order: { id: 'DESC' },
        relations: { location: true, worker: true },
      });

      if (!locationProcessed.isComplete) {
        const combinationsProcessed = await transaction.find(SearchCombinationsProcessed, {
          where: { processed: { id: locationProcessed.id }, isComplete: false },
          order: { id: 'ASC' },
        });

        return { ...locationProcessed, combinations: combinationsProcessed };
      }

      return this.getNextLocationProcessed(workerId, transaction);
    });
  }

  async isLocationProcessedComplete(id: number) {
    const locationProcessed = await this.locationProcessedRepository.findOne({
      where: { id },
    });
    return locationProcessed.isComplete;
  }

  async setLocationProcessedComplete(id: number): Promise<LocationProcessed> {
    return this.locationProcessedRepository.save({ id, isComplete: true });
  }

  async updateSearchCombination(
    id: number,
    data: SearchCombinationsProcessedEntity,
  ): Promise<SearchCombinationsProcessed> {
    return this.searchCombinationsProcessedRepository.save({
      id,
      ...data,
    });
  }

  async setSearchCombinationComplete(id: number): Promise<SearchCombinationsProcessed> {
    return this.searchCombinationsProcessedRepository.save({ id, isComplete: true });
  }

  @Cron(CronExpression.EVERY_4_HOURS)
  async autoClearingOutdatedProcessedLocations() {
    const subquery = this.locationProcessedRepository
      .createQueryBuilder()
      .select('id')
      .where("updated_at < NOW() - INTERVAL '30 day'")
      .andWhere('is_complete = :isComplete', { isComplete: true })
      .limit(10000);

    await this.locationProcessedRepository
      .createQueryBuilder()
      .delete()
      .where(`id IN (${subquery.getQuery()})`)
      .setParameters(subquery.getParameters())
      .execute();
  }

  async setAdsToCheckHistory(locationCode: string, countryCode: string) {
    const location = await this.locationsService.findRealEstateAdsByLocationCode(locationCode, countryCode);
    if (location?.realEstateAds?.length) {
      const adsIds = location.realEstateAds.map((ad) => ({
        adId: ad.id,
      }));
      return this.adsProcessedHistoryRepository.save(adsIds, { chunk: 1000 });
    }
  }
}
