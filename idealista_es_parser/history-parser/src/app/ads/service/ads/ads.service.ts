import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RealEstateAd, RealEstateAdStates, RealEstateAdHistory, Seller, SellerContacts } from 'src/database/entities';
import { DeepPartial, EntityManager, Repository } from 'typeorm';
import { ApiDataRealEstateAd, ApiInactiveAdData } from 'src/libs/types';
import { DefaultAdStates, defaultSellerContactValue, DefaultSellerProps } from '../../constants';
import { SellerService } from '../seller/seller.service';
import { DatabaseConnectionNames } from 'src/core/constants';

@Injectable()
export class AdsService {
  constructor(
    @InjectRepository(RealEstateAdStates, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdStateRepository: Repository<RealEstateAdStates>,
    @InjectRepository(RealEstateAdHistory, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdHistoryRepository: Repository<RealEstateAdHistory>,
    private readonly sellerService: SellerService,
  ) {}

  private async findLastHistoryRecord(id: number) {
    return this.realEstateAdHistoryRepository.findOne({
      where: { realEstateAd: { id } },
      order: { id: 'DESC' },
      relations: { realEstateAd: true },
    });
  }

  private async findOrSaveState(state: string) {
    const existState = await this.realEstateAdStateRepository.findOne({ where: { state } });
    if (existState) return existState;
    return this.realEstateAdStateRepository.save({ state });
  }

  async update(
    transaction: EntityManager,
    data: ApiDataRealEstateAd,
    realEstateAd: RealEstateAd,
    seller: Seller,
    contact: SellerContacts,
  ) {
    const adData: DeepPartial<RealEstateAd> = {
      id: realEstateAd.id,
    };

    if (!realEstateAd.isActive) {
      adData.isActive = true;
    }

    if (data?.state !== realEstateAd.state.state) {
      const state = await this.findOrSaveState(data?.state || DefaultAdStates.ACTIVE);
      adData.state = state;
    }

    const price = Math.round(Number(data?.priceInfo?.amount || data?.price));

    if (price) {
      let date = new Date();
      const timestamp = Number(data?.modificationDate?.value);

      if (timestamp) {
        date = new Date(timestamp);
      }

      const history = await this.findLastHistoryRecord(realEstateAd.id);
      if (history?.price !== price) {
        await transaction.save(RealEstateAdHistory, { date, price, realEstateAd, isActive: true });
      }
    }

    if (
      contact.name !== (data.contactInfo?.contactName || defaultSellerContactValue) ||
      seller.commercialName !== (data.contactInfo?.commercialName || DefaultSellerProps.COMMERCIAL_NAME) ||
      seller.code !== (data.contactInfo?.micrositeShortName || DefaultSellerProps.CODE)
    ) {
      const seller = await this.sellerService.findOrSaveSeller(
        data.contactInfo?.micrositeShortName,
        data.contactInfo?.commercialName,
        data.contactInfo?.userType,
      );
      const contact = await this.sellerService.findOrSaveContact(
        seller,
        data.contactInfo?.contactName,
        data.contactInfo?.phone1?.phoneNumberForMobileDialing,
      );

      adData.contact = contact;
    }

    const adInstance = await transaction.create(RealEstateAd, adData);
    await transaction.save(RealEstateAd, adInstance);
  }

  async updateInactive(transaction: EntityManager, data: ApiInactiveAdData, realEstateAd: RealEstateAd) {
    const lastHistoryRecord = await this.findLastHistoryRecord(realEstateAd.id);

    const price = Math.round(Number(data?.ad?.price));

    let date = new Date();

    if (data?.ad?.lastDeactivationDate) {
      date = new Date(Number(data.ad.lastDeactivationDate));
    }

    if (!lastHistoryRecord && price) {
      return transaction.save(RealEstateAdHistory, { date, price, realEstateAd, isActive: false });
    }

    if (lastHistoryRecord?.isActive) {
      if (price && lastHistoryRecord.price !== price) {
        await transaction.save(RealEstateAdHistory, {
          date,
          price,
          isActive: false,
          id: lastHistoryRecord.id,
        });
      }

      const state = await this.findOrSaveState(DefaultAdStates.INACTIVE);
      const adInstance = await transaction.create(RealEstateAd, { id: realEstateAd.id, state, isActive: false });
      await transaction.save(RealEstateAd, adInstance);
    }
  }
}
