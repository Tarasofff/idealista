import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  RealEstateAd,
  RealEstateAdStates,
  RealEstateDetailedSubTypes,
  RealEstateDetailedTypes,
  RealEstateLabels,
  RealEstateOperationTypes,
  RealEstateStatuses,
  RealEstateTypes,
  RealEstateAdHistory,
} from 'src/database/entities';
import { DeepPartial, EntityManager, Repository } from 'typeorm';
import { LocationsService } from 'src/app/ads/service/locations/locations.service';
import { SellerService } from 'src/app/ads/service/seller/seller.service';
import { DatabaseConnectionNames } from 'src/core/constants';
import { ApiDataRealEstateAd, ApiDataLabel, PropertyTypes, OperationTypes } from 'src/libs/types';
import { DefaultAdStates, defaultSellerContactValue, DefaultSellerProps } from '../../constants';

@Injectable()
export class AdsService {
  constructor(
    @InjectRepository(RealEstateAd, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdRepository: Repository<RealEstateAd>,
    @InjectRepository(RealEstateAdStates, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdStateRepository: Repository<RealEstateAdStates>,
    @InjectRepository(RealEstateTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateTypesRepository: Repository<RealEstateTypes>,
    @InjectRepository(RealEstateOperationTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateOperationTypesRepository: Repository<RealEstateOperationTypes>,
    @InjectRepository(RealEstateDetailedTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateDetailedTypesRepository: Repository<RealEstateDetailedTypes>,
    @InjectRepository(RealEstateDetailedSubTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateDetailedSubTypesRepository: Repository<RealEstateDetailedSubTypes>,
    @InjectRepository(RealEstateLabels, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdLabelsRepository: Repository<RealEstateLabels>,
    @InjectRepository(RealEstateStatuses, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateStatusesRepository: Repository<RealEstateStatuses>,
    private readonly locationsService: LocationsService,
    private readonly sellerService: SellerService,
  ) {}

  private isValidPrice(price: number) {
    return !price.toString().includes('.');
  }

  private async findOrSaveDetailedType(type: string) {
    const existType = await this.realEstateDetailedTypesRepository.findOne({ where: { type } });
    if (existType) return existType;
    return this.realEstateDetailedTypesRepository.save({ type });
  }

  private async findOrSaveDetailedSubType(type: string) {
    const existSubType = await this.realEstateDetailedSubTypesRepository.findOne({ where: { type } });
    if (existSubType) return existSubType;
    return this.realEstateDetailedSubTypesRepository.save({ type });
  }

  private async findOrSaveLabels(data: ApiDataLabel[]) {
    const labels: RealEstateLabels[] = [];

    for (const label of data) {
      if (label?.name) {
        const existLabel = await this.realEstateAdLabelsRepository.findOne({ where: { name: label.name } });
        if (existLabel) {
          labels.push(existLabel);
        } else {
          const saveLabel = await this.realEstateAdLabelsRepository.save({
            name: label.name,
            text: label?.text,
          });
          labels.push(saveLabel);
        }
      }
    }

    return labels;
  }

  private async findOrSaveStatus(status: string) {
    const existStatus = await this.realEstateStatusesRepository.findOne({ where: { status } });
    if (existStatus) return existStatus;
    return this.realEstateStatusesRepository.save({ status });
  }

  async findAllRealEstateTypes() {
    return this.realEstateTypesRepository.find();
  }

  async findAllRealEstateOperationTypes() {
    return this.realEstateOperationTypesRepository.find();
  }

  private async saveHistory(
    transaction: EntityManager,
    price: number,
    realEstateAd: RealEstateAd,
  ): Promise<RealEstateAdHistory> {
    const date = new Date();

    const history = await transaction.findOne(RealEstateAdHistory, {
      where: { realEstateAd: { id: realEstateAd.id } },
      order: { id: 'DESC' },
      relations: { realEstateAd: true },
    });

    const roundPrice = Math.round(Number(price));

    if (history?.price !== roundPrice) {
      return transaction.save(RealEstateAdHistory, { date, price: roundPrice, realEstateAd, isActive: true });
    }
  }

  private async getCreatedAdInstance(
    transaction: EntityManager,
    data: ApiDataRealEstateAd,
    propertyType: PropertyTypes,
    operation: OperationTypes,
  ) {
    const realEstateType = await this.realEstateTypesRepository.findOne({ where: { type: propertyType } });
    const realEstateOperation = await this.realEstateOperationTypesRepository.findOne({
      where: { type: operation },
    });

    const state = await this.realEstateAdStateRepository.findOne({ where: { state: DefaultAdStates.ACTIVE } });

    const { municipality, district, neighborhood } = await this.locationsService.saveLocationsChain(
      data.province,
      data.municipality,
      data?.district,
      data?.neighborhood,
      data.locationId,
    );

    const countryCode = this.locationsService.getCountryCodeByLocationId(data.locationId); //ES
    const locationCode = await this.locationsService.findOrSaveLocationCode(data.locationId, countryCode);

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

    const adData: DeepPartial<RealEstateAd> = {
      code: data.propertyCode,
      description: data?.description,
      url: data?.url,
      promoName: data?.promoName,
      roomCount: data?.rooms && String(data.rooms),
      bathroomCount: data?.bathrooms && String(data.bathrooms),
      address: data?.address,
      premiseArea: data?.size && String(data.size),
      floor: data?.floor && String(data.floor),
      type: realEstateType,
      operation: realEstateOperation,
      isActive: true,
      municipality,
      district,
      neighborhood,
      state,
      contact,
      locationCode,
      features: {
        hasParkingSpace: data?.parkingSpace?.hasParkingSpace,
        isParkingSpaceIncludedInPrice: data?.parkingSpace?.isParkingSpaceIncludedInPrice,
        hasTerrace: data?.features?.hasTerrace,
        hasLift: data?.hasLift,
        hasBoxRoom: data?.features?.hasBoxRoom,
        hasGarden: data?.features?.hasGarden,
        hasSwimmingPool: data?.features?.hasSwimmingPool,
        hasAirConditioning: data?.features?.hasAirConditioning,
      },
    };

    if (data?.labels) {
      const labels = await this.findOrSaveLabels(data.labels);
      adData.labels = labels;
    }

    if (data?.suggestedTexts?.title || data?.suggestedTexts?.subtitle || data?.suggestedTexts?.description) {
      const suggestedText = {
        title: data.suggestedTexts.title,
        subtitle: data.suggestedTexts.subtitle,
        description: data.suggestedTexts.description,
      };
      adData.suggestedText = suggestedText;
    }

    if (data?.detailedType?.typology) {
      let detailedType = await this.findOrSaveDetailedType(data.detailedType.typology);

      if (data.detailedType?.subTypology) {
        const subType = await this.findOrSaveDetailedSubType(data.detailedType.subTypology);
        const existTypeWithSubType = await this.realEstateDetailedTypesRepository.findOne({
          where: { id: detailedType.id, subType: { id: subType.id } },
          relations: { subType: true },
        });

        if (existTypeWithSubType) {
          detailedType = existTypeWithSubType;
        } else {
          detailedType = await this.realEstateDetailedTypesRepository.save({ id: detailedType.id, subType });
        }
      }

      adData.detailedType = detailedType;
    }

    if (data?.status) {
      const status = await this.findOrSaveStatus(data.status);
      adData.status = status;
    }

    return transaction.create(RealEstateAd, adData);
  }

  private async getUpdatedAdInstance(
    transaction: EntityManager,
    realEstateAd: RealEstateAd,
    data: ApiDataRealEstateAd,
  ) {
    const adData: DeepPartial<RealEstateAd> = { id: realEstateAd.id };

    if (!realEstateAd.isActive) {
      adData.isActive = true;
    }

    if (
      realEstateAd.contact.name !== (data.contactInfo?.contactName || defaultSellerContactValue) ||
      realEstateAd.contact.seller.commercialName !==
        (data.contactInfo?.commercialName || DefaultSellerProps.COMMERCIAL_NAME) ||
      realEstateAd.contact.seller.code !== (data.contactInfo?.micrositeShortName || DefaultSellerProps.CODE)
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

    if (!realEstateAd.locationCode || realEstateAd.locationCode.code !== data.locationId) {
      const { municipality, district, neighborhood } = await this.locationsService.saveLocationsChain(
        data.province,
        data.municipality,
        data?.district,
        data?.neighborhood,
        data.locationId,
      );
      const countryCode = this.locationsService.getCountryCodeByLocationId(data.locationId); //ES
      const locationCode = await this.locationsService.findOrSaveLocationCode(data.locationId, countryCode);
      adData.locationCode = locationCode;
      adData.municipality = municipality;
      adData.district = district;
      adData.neighborhood = neighborhood;
    }

    if (realEstateAd.state.state === DefaultAdStates.INACTIVE) {
      const state = await this.realEstateAdStateRepository.findOne({ where: { state: DefaultAdStates.ACTIVE } });
      adData.state = state;
    }

    return transaction.create(RealEstateAd, adData);
  }

  async processingAd(data: ApiDataRealEstateAd, propertyType: PropertyTypes, operation: OperationTypes) {
    return this.realEstateAdRepository.manager.transaction(async (transaction) => {
      const realEstateAd = await transaction.findOne(RealEstateAd, {
        where: { code: data.propertyCode },
        relations: {
          state: true,
          locationCode: true,
          municipality: true,
          district: true,
          neighborhood: true,
          contact: { seller: true },
        },
      });

      const adData: DeepPartial<RealEstateAd> = realEstateAd
        ? await this.getUpdatedAdInstance(transaction, realEstateAd, data)
        : await this.getCreatedAdInstance(transaction, data, propertyType, operation);

      const savedAd = await this.realEstateAdRepository.save(adData);

      const price =
        data?.priceInfo?.transferPrice?.amount && !this.isValidPrice(data.price)
          ? data?.priceInfo?.transferPrice?.amount
          : data.price;

      if (price) {
        await this.saveHistory(transaction, price, savedAd);
      }
    });
  }
}
