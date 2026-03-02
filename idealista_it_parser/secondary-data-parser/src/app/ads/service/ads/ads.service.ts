import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  RealEstateAd,
  RealEstateExtendedTypes,
  RealEstateHomeTypes,
  RealEstateHousingFurnitures,
  RealEstateImageTags,
  RealEstateVirtual3DTourCategories,
  RealEstateVirtual3DTourTypes,
  RealEstateAdStates,
  RealEstateEnergyCertificationTitles,
  RealEstateEnergyConsumptionTypes,
  RealEstateImage,
  RealEstateVideo,
  RealEstateVirtual3DTour,
  RealEstateAdHistory,
  RealEstateAdPromotionTypes,
  RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys,
  RealEstateAdCharacteristicsDescriptionKeys,
  RealEstateAdCharacteristicsDescriptionTitles,
  Seller,
  SellerContacts,
} from 'src/database/entities';
import { DeepPartial, EntityManager, Repository } from 'typeorm';
import {
  ApiDataEnergyCertification,
  ApiDataMultimediaImage,
  ApiDataMultimediaVideo,
  ApiDataRealEstateAd,
  ApiDataVirtual3DTour,
  RealEstateEnergyCertificationEntity,
  RealEstateEnergyConsumptionEntity,
  ApiDataCharacteristicsDescription,
  RealEstateAdCharacteristicsDescriptionDetailFeaturesEntity,
  RealEstateAdCharacteristicsDescriptionEntity,
  ApiInactiveAdData,
} from 'src/libs/types';
import { DefaultAdStates, defaultSellerContactValue, DefaultSellerProps } from '../../constants';
import { SellerService } from '../seller/seller.service';
import { DatabaseConnectionNames } from 'src/core/constants';

@Injectable()
export class AdsService {
  constructor(
    @InjectRepository(RealEstateAd, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdRepository: Repository<RealEstateAd>,
    @InjectRepository(RealEstateExtendedTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateExtendedTypesRepository: Repository<RealEstateExtendedTypes>,
    @InjectRepository(RealEstateHomeTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateHomeTypesRepository: Repository<RealEstateHomeTypes>,
    @InjectRepository(RealEstateHousingFurnitures, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateHousingFurnituresRepository: Repository<RealEstateHousingFurnitures>,
    @InjectRepository(RealEstateImageTags, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateImageTagsRepository: Repository<RealEstateImageTags>,
    @InjectRepository(RealEstateVirtual3DTourCategories, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateVirtual3DTourCategoriesTourRepository: Repository<RealEstateVirtual3DTourCategories>,
    @InjectRepository(RealEstateVirtual3DTourTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly RealEstateVirtual3DTourTypesRepository: Repository<RealEstateVirtual3DTourTypes>,
    @InjectRepository(RealEstateAdStates, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdStateRepository: Repository<RealEstateAdStates>,
    @InjectRepository(RealEstateEnergyCertificationTitles, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateEnergyCertificationTitlesRepository: Repository<RealEstateEnergyCertificationTitles>,
    @InjectRepository(RealEstateEnergyConsumptionTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateEnergyConsumptionTypesRepository: Repository<RealEstateEnergyConsumptionTypes>,
    @InjectRepository(RealEstateAdHistory, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdHistoryRepository: Repository<RealEstateAdHistory>,
    @InjectRepository(RealEstateAdPromotionTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdPromotionTypesRepository: Repository<RealEstateAdPromotionTypes>,
    @InjectRepository(
      RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys,
      DatabaseConnectionNames.ALL_REAL_ESTATE_ADS,
    )
    private readonly realEstateAdCharacteristicsDescriptionDetailFeaturesKeys: Repository<RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys>,
    @InjectRepository(RealEstateAdCharacteristicsDescriptionKeys, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdCharacteristicsDescriptionKeys: Repository<RealEstateAdCharacteristicsDescriptionKeys>,
    @InjectRepository(RealEstateAdCharacteristicsDescriptionTitles, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdCharacteristicsDescriptionTitles: Repository<RealEstateAdCharacteristicsDescriptionTitles>,
    private readonly sellerService: SellerService,
  ) {}

  // OLD VERSION
  // private async saveVideos(tx: EntityManager, videos: ApiDataMultimediaVideo[], realEstateAd: RealEstateAd) {
  //   for (const video of videos) {
  //     if (video?.url) {
  //       const mappedVideo = {
  //         url: video.url,
  //         isProfessionalVideo: video?.isProfessionalVideo,
  //         thumbnail: video?.thumbnail,
  //         code: video?.multimediaId ? String(video?.multimediaId) : null,
  //         deepLink: video?.deeplinkUrl,
  //       };

  //       await tx.upsert(
  //         RealEstateVideo,
  //         { ...mappedVideo, realEstateAd },
  //         {
  //           conflictPaths: ['url'],
  //           skipUpdateIfNoValuesChanged: true,
  //           upsertType: 'on-duplicate-key-update',
  //         },
  //       );
  //     }
  //   }
  // }

  private async saveVideos(transaction: EntityManager, videos: ApiDataMultimediaVideo[], realEstateAd: RealEstateAd) {
    for (const video of videos) {
      if (video?.url) {
        const existMedia = await transaction.findOne(RealEstateVideo, { where: { url: video.url } });

        if (!existMedia) {
          const videoInstance = await transaction.create(RealEstateVideo, {
            realEstateAd,
            url: video.url,
            isProfessionalVideo: video?.isProfessionalVideo,
            thumbnail: video?.thumbnail,
            code: video?.multimediaId && String(video.multimediaId),
            deepLink: video?.deeplinkUrl,
          });
          await transaction.save(RealEstateVideo, videoInstance);
        }
      }
    }
  }

  private async findOrSaveHomeType(type: string) {
    const existType = await this.realEstateHomeTypesRepository.findOne({ where: { type } });
    if (existType) return existType;
    return this.realEstateHomeTypesRepository.save({ type });
  }

  private async findOrSaveExtendedType(type: string) {
    const existType = await this.realEstateExtendedTypesRepository.findOne({ where: { type } });
    if (existType) return existType;
    return this.realEstateExtendedTypesRepository.save({ type });
  }

  private async findOrSaveVirtual3DTourCategory(name: string) {
    const existCategory = await this.realEstateVirtual3DTourCategoriesTourRepository.findOne({ where: { name } });
    if (existCategory) return existCategory;
    return this.realEstateVirtual3DTourCategoriesTourRepository.save({ name });
  }

  private async findOrSaveVirtual3DTourType(type: string) {
    const existType = await this.RealEstateVirtual3DTourTypesRepository.findOne({ where: { type } });
    if (existType) return existType;
    return this.RealEstateVirtual3DTourTypesRepository.save({ type });
  }

  private async saveVirtual3DTours(
    transaction: EntityManager,
    tours: ApiDataVirtual3DTour[],
    realEstateAd: RealEstateAd,
  ) {
    for (const tour of tours) {
      if (tour?.url) {
        const existVirtualTour = await transaction.findOne(RealEstateVirtual3DTour, { where: { url: tour.url } });

        if (!existVirtualTour) {
          const virtualTourData: DeepPartial<RealEstateVirtual3DTour> = {
            url: tour.url,
            thumbnail: tour?.thumbnail,
            realEstateAd,
          };

          if (tour?.tourType) {
            const type = await this.findOrSaveVirtual3DTourType(tour.tourType);
            Object.assign(virtualTourData, { type });
          }

          if (tour?.category) {
            const category = await this.findOrSaveVirtual3DTourCategory(tour.category);
            Object.assign(virtualTourData, { category });
          }

          const virtualTourInstance = await transaction.create(RealEstateVirtual3DTour, virtualTourData);
          await transaction.save(RealEstateVirtual3DTour, virtualTourInstance);
        }
      }
    }
  }

  //OLD VERSION
  // private async saveVirtual3DTours(tx: EntityManager, tours: ApiDataVirtual3DTour[], realEstateAd: RealEstateAd) {
  //   for (const tour of tours) {
  //     if (tour?.url) {
  //       const mappedTour = {
  //         url: tour.url,
  //         thumbnail: tour?.thumbnail,
  //       };

  //       let type = null;
  //       let category = null;

  //       if (tour?.tourType) {
  //         type = await this.findOrSaveVirtual3DTourType(tour.tourType);
  //       }

  //       if (tour?.category) {
  //         category = await this.findOrSaveVirtual3DTourCategory(tour.category);
  //       }

  //       await tx.upsert(
  //         RealEstateVirtual3DTour,
  //         { ...mappedTour, type, category, realEstateAd },
  //         { conflictPaths: ['url'], skipUpdateIfNoValuesChanged: true, upsertType: 'on-duplicate-key-update' },
  //       );
  //     }
  //   }
  // }

  private async findOrSaveHousingFurnitures(name: string) {
    const existType = await this.realEstateHousingFurnituresRepository.findOne({ where: { name } });
    if (existType) return existType;
    return this.realEstateHousingFurnituresRepository.save({ name });
  }

  private async findOrSaveImageTag(tag: string) {
    const existTag = await this.realEstateImageTagsRepository.findOne({ where: { tag } });
    if (existTag) return existTag;
    return this.realEstateImageTagsRepository.save({ tag });
  }

  private async saveImages(transaction: EntityManager, images: ApiDataMultimediaImage[], realEstateAd: RealEstateAd) {
    for (const image of images) {
      if (image?.url) {
        const existImage = await transaction.findOne(RealEstateImage, { where: { url: image.url } });

        if (!existImage) {
          const imageData = {
            url: image.url,
            code: image?.multimediaId ? String(image?.multimediaId) : null,
            deepLink: image?.deeplinkUrl,
            realEstateAd,
          };

          if (image?.tag) {
            const tag = await this.findOrSaveImageTag(image.tag);
            Object.assign(imageData, { tag });
          }

          const imageInstance = await transaction.create(RealEstateImage, imageData);
          await transaction.save(RealEstateImage, imageInstance);
        }
      }
    }
  }

  //OLD VERSION
  // private async saveImages(tx: EntityManager, images: ApiDataMultimediaImage[], realEstateAd: RealEstateAd) {
  //   for (const image of images) {
  //     if (image?.url) {
  //       const mappedImage = {
  //         url: image.url,
  //         code: image?.multimediaId ? String(image?.multimediaId) : null,
  //         deepLink: image?.deeplinkUrl,
  //       };
  //       let tag = null;

  //       if (image?.tag) {
  //         tag = await this.findOrSaveImageTag(image.tag);
  //       }

  //       await tx.upsert(
  //         RealEstateImage,
  //         { ...mappedImage, tag, realEstateAd },
  //         {
  //           conflictPaths: ['url'],
  //           skipUpdateIfNoValuesChanged: true,
  //           upsertType: 'on-duplicate-key-update',
  //         },
  //       );
  //     }
  //   }
  // }

  private async findOrSaveState(state: string) {
    const existState = await this.realEstateAdStateRepository.findOne({ where: { state } });
    if (existState) return existState;
    return this.realEstateAdStateRepository.save({ state });
  }

  private async findOrSaveEnergyCertificationTitle(title: string) {
    const existTitle = await this.realEstateEnergyCertificationTitlesRepository.findOne({ where: { title } });
    if (existTitle) return existTitle;
    return this.realEstateEnergyCertificationTitlesRepository.save({ title });
  }

  private async findOrSaveEnergyConsumptionType(type: string) {
    const existType = await this.realEstateEnergyConsumptionTypesRepository.findOne({ where: { type } });
    if (existType) return existType;
    return this.realEstateEnergyConsumptionTypesRepository.save({ type });
  }

  private async getEnergyCertification(data: ApiDataEnergyCertification): Promise<RealEstateEnergyCertificationEntity> {
    const energyCertificationTitle = await this.findOrSaveEnergyCertificationTitle(data.title);
    const energyConsumptionType = await this.findOrSaveEnergyConsumptionType(data.energyConsumption.type);
    return {
      title: energyCertificationTitle,
      text: data?.text,
      energyConsumption: {
        prefix: data.energyConsumption?.prefix,
        type: energyConsumptionType,
      } as RealEstateEnergyConsumptionEntity,
    };
  }

  private async findOrSavePromotionType(type: string) {
    const existType = await this.realEstateAdPromotionTypesRepository.findOne({ where: { type } });
    if (existType) return existType;
    return this.realEstateAdPromotionTypesRepository.save({ type });
  }

  private async findLastHistoryRecord(id: number) {
    return this.realEstateAdHistoryRepository.findOne({
      where: { realEstateAd: { id } },
      order: { id: 'DESC' },
      relations: { realEstateAd: true },
    });
  }

  private async findOrSaveCharacteristicsDescriptionsKey(key: string) {
    const existKey = await this.realEstateAdCharacteristicsDescriptionKeys.findOne({ where: { key } });
    if (existKey) return existKey;
    return this.realEstateAdCharacteristicsDescriptionKeys.save({ key });
  }

  private async findOrSaveCharacteristicsDescriptionsTitle(title: string) {
    const existTitle = await this.realEstateAdCharacteristicsDescriptionTitles.findOne({ where: { title } });
    if (existTitle) return existTitle;
    return this.realEstateAdCharacteristicsDescriptionTitles.save({ title });
  }

  private async findOrSaveCharacteristicsDescriptionsDetailFeaturesKeys(key: string) {
    const existKey = await this.realEstateAdCharacteristicsDescriptionDetailFeaturesKeys.findOne({ where: { key } });
    if (existKey) return existKey;
    return this.realEstateAdCharacteristicsDescriptionDetailFeaturesKeys.save({ key });
  }

  private async getCharacteristicsDescriptions(characteristicsDescriptions: ApiDataCharacteristicsDescription[]) {
    const detailsCharacteristics: RealEstateAdCharacteristicsDescriptionEntity[] = [];

    for (const characteristics of characteristicsDescriptions) {
      if (characteristics?.key || characteristics?.title) {
        let key: RealEstateAdCharacteristicsDescriptionKeys = null;
        let title: RealEstateAdCharacteristicsDescriptionTitles = null;
        const detailFeatures: RealEstateAdCharacteristicsDescriptionDetailFeaturesEntity[] = [];

        if (characteristics?.key) {
          key = await this.findOrSaveCharacteristicsDescriptionsKey(characteristics.key);
        }

        if (characteristics?.title) {
          title = await this.findOrSaveCharacteristicsDescriptionsTitle(characteristics.title);
        }

        if (characteristics?.detailFeatures?.length) {
          for (const feature of characteristics.detailFeatures) {
            if (feature?.phrase) {
              let detailFeaturesKey: RealEstateAdCharacteristicsDescriptionDetailFeaturesKeys = null;

              if (feature?.key) {
                detailFeaturesKey = await this.findOrSaveCharacteristicsDescriptionsDetailFeaturesKeys(feature.key);
              }

              detailFeatures.push({
                phrase: feature.phrase,
                key: detailFeaturesKey,
              });
            }
          }
        }

        detailsCharacteristics.push({
          key,
          title,
          detailFeatures,
        });
      }
    }

    return detailsCharacteristics;
  }

  async update(
    transaction: EntityManager,
    data: ApiDataRealEstateAd,
    realEstateAd: RealEstateAd,
    seller: Seller,
    contact: SellerContacts,
  ) {
    const adData: DeepPartial<RealEstateAd> = {
      isAuction: data?.moreCharacteristics?.isAuction,
      plotOfLandArea: data?.moreCharacteristics?.plotOfLand && String(data.moreCharacteristics.plotOfLand),
      premiseLivingArea: data?.moreCharacteristics?.usableArea && String(data.moreCharacteristics.usableArea),
      deepLink: data?.link?.url,
      isActive: true,
      updated: true,
      id: realEstateAd.id,
    };

    let extendedType: RealEstateExtendedTypes = null;
    let homeType: RealEstateHomeTypes = null;
    let housingFurnitures: RealEstateHousingFurnitures = null;
    let state: RealEstateAdStates = await this.realEstateAdStateRepository.findOne({
      where: { state: DefaultAdStates.ACTIVE },
    });
    let energyCertification: RealEstateEnergyCertificationEntity = null;
    let promotionProperties: RealEstateAd = null;
    let promotion: RealEstateAd = null;
    let promotionType: RealEstateAdPromotionTypes = null;
    let characteristicsDescriptions: RealEstateAdCharacteristicsDescriptionEntity[] = null;

    if (data?.translatedTexts?.characteristicsDescriptions) {
      characteristicsDescriptions = await this.getCharacteristicsDescriptions(
        data.translatedTexts.characteristicsDescriptions,
      );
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

    if (data?.promotion) {
      if (data.promotion?.promotionType) {
        promotionType = await this.findOrSavePromotionType(data.promotion.promotionType);
      }

      if (data.promotion?.promotionId) {
        const promotionParent = await this.realEstateAdRepository.findOne({
          where: { code: String(data?.promotion?.promotionId) },
        });
        if (promotionParent) {
          promotionProperties = await this.realEstateAdRepository.findOne({
            where: {
              id: promotionParent.id,
              promotionProperties: { code: String(data.adid) },
            },
            relations: { promotionProperties: true },
          });
          if (!promotionProperties) {
            promotion = promotionParent;
          }
        } else {
          return;
        }
      }
    }

    if (data?.state !== state.state) {
      state = await this.findOrSaveState(data.state);
    }

    if (data?.extendedPropertyType) {
      extendedType = await this.findOrSaveExtendedType(data.extendedPropertyType);
    }

    if (data?.homeType) {
      homeType = await this.findOrSaveHomeType(data.homeType);
    }

    if (data?.moreCharacteristics?.housingFurnitures) {
      housingFurnitures = await this.findOrSaveHousingFurnitures(data.moreCharacteristics.housingFurnitures);
    }

    if (data?.energyCertification?.title && data?.energyCertification?.energyConsumption?.type) {
      energyCertification = await this.getEnergyCertification(data.energyCertification);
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

    const adInstance = await transaction.create(RealEstateAd, {
      ...adData,
      extendedType,
      homeType,
      housingFurnitures,
      state,
      energyCertification,
      promotionType,
      promotion,
      characteristicsDescriptions,
    });

    await transaction.save(RealEstateAd, adInstance);

    if (data?.multimedia?.videos) {
      await this.saveVideos(transaction, data.multimedia.videos, realEstateAd);
    }

    if (data?.multimedia?.images) {
      await this.saveImages(transaction, data.multimedia.images, realEstateAd);
    }

    if (data?.multimedia?.virtual3DTours) {
      await this.saveVirtual3DTours(transaction, data.multimedia.virtual3DTours, realEstateAd);
    }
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
