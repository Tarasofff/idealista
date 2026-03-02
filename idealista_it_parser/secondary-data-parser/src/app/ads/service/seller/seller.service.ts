import { Injectable } from '@nestjs/common';
import {
  RealEstateOperationTypes,
  RealEstateTypes,
  RequestFingerprint,
  Seller,
  SellerContacts,
  SellerTypes,
} from 'src/database/entities';
import { ApiDataContactInfo } from 'src/libs/types/api.response.data.type';
import { EntityManager, Repository } from 'typeorm';
import { countryCode, DatabaseConnectionNames, domain } from 'src/core/constants';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import helpers from 'src/core/helpers';
import {
  AppConfig,
  FetchRequestParameters,
  IdealistaApiConfig,
  MoreSellerDetails,
  SellerAddressEntity,
} from 'src/libs/types';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { defaultSellerContactValue, DefaultSellerProps, DefaultSellerTypes } from '../../constants';
import { FingerprintService } from 'src/app/api-access/service/fingerprint/fingerprint.service';
import { HeadersService } from 'src/app/api-access/service/headers/headers.service';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ErrorLimits } from 'src/app/api-access/constants';
import { HttpErrorLimitService } from 'src/app/api-access/service/http-error-limit/http.error.limit.service';
import {
  HttpConnectionError,
  ApiXSSProtectionError,
  ApiAccessError,
  ApiBadRequestError,
  ApiInternalServerError,
  ApiServiceUnavailableError,
  ApiNotFoundError,
} from 'src/core/errors';

@Injectable()
export class SellerService {
  private idealistaAppConfig: IdealistaApiConfig;

  constructor(
    @InjectRepository(Seller, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerRepository: Repository<Seller>,
    @InjectRepository(SellerTypes, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerTypesRepository: Repository<SellerTypes>,
    @InjectRepository(SellerContacts, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly sellerContactsRepository: Repository<SellerContacts>,
    private readonly loggerService: ConsoleLoggerService,
    private readonly fetchService: FetchService,
    private readonly requestFingerprintService: FingerprintService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly headersService: HeadersService,
    private readonly httpErrorLimitService: HttpErrorLimitService,
  ) {
    this.idealistaAppConfig = this.configService.get<IdealistaApiConfig>('idealistaApi');
  }

  private async findOrSaveSellerType(type: string) {
    const existType = await this.sellerTypesRepository.findOne({ where: { type } });
    if (existType) return existType;
    return this.sellerTypesRepository.save({ type });
  }

  async findOrSaveContact(seller: Seller, name: string, phone?: string) {
    const existContact = await this.sellerContactsRepository.findOne({
      where: {
        seller: { id: seller.id },
        name: name || defaultSellerContactValue,
        phone: phone || defaultSellerContactValue,
      },
      relations: { seller: true },
    });

    if (existContact) return existContact;

    return this.sellerContactsRepository.save({
      seller,
      name,
      phone,
    });
  }

  async findOrSaveSeller(micrositeShortName: string, commercialName: string, userType: string) {
    const existSeller = await this.sellerRepository.findOne({
      where: { code: micrositeShortName || DefaultSellerProps.CODE },
      relations: { type: true },
    });

    if (!existSeller) {
      const type = await this.findOrSaveSellerType(userType || DefaultSellerTypes.PRIVATE);
      return this.sellerRepository.save({
        code: micrositeShortName || DefaultSellerProps.CODE,
        type,
        commercialName,
      });
    }

    if (existSeller.commercialName !== commercialName) {
      await this.sellerRepository.save({ id: existSeller.id, commercialName });
    }

    if (existSeller.type.type !== userType) {
      const type = await this.findOrSaveSellerType(userType || DefaultSellerTypes.PRIVATE);
      await this.sellerRepository.save({ id: existSeller.id, type });
    }

    return this.sellerRepository.findOne({
      where: { id: existSeller.id },
    });
  }

  private async fetchRequestParameters(
    sellerCode: string,
    fingerprint: RequestFingerprint,
  ): Promise<FetchRequestParameters> {
    const httpMethod = 'GET';
    const body = '';

    const { sortSearchParams, searchParams } = helpers.mapDataToSortSearchParams({
      t: fingerprint.deviceIdentifier,
      k: this.idealistaAppConfig.apiKey,
    });

    const {
      seed,
      signature,
      authorization,
      'user-agent': UserAgent,
      device_identifier,
    } = await this.headersService.getAccessHeaders(fingerprint, httpMethod, sortSearchParams, body);

    const defaultHeaders = this.headersService.getDefaultHeaders();

    const mergedHeaders = {
      ...defaultHeaders,
      seed,
      signature,
      authorization,
      device_identifier,
      'user-agent': UserAgent,
      'accept-encoding': 'gzip',
    };

    const url = `https://${domain}/api/3.5/${countryCode}/microsite/${sellerCode}?${searchParams}`;

    return { url, headers: mergedHeaders, method: httpMethod, body };
  }

  private async getMoreSellerDetails(sellerCode: string, workerId: number): Promise<MoreSellerDetails> {
    const fingerprint = await this.requestFingerprintService.getFingerprint(workerId);

    const { url, headers, method } = await this.fetchRequestParameters(sellerCode, fingerprint);

    const { connection, apiAccess, badRequest, internalServerError, xss, serviceUnavailable } =
      await this.httpErrorLimitService.getAllErrorsLimits(fingerprint.proxy.id);

    try {
      await this.requestFingerprintService.setUsageLimit(fingerprint.id, --fingerprint.usageLimit);

      const moreSellerDetails = await this.fetchService.fetch<MoreSellerDetails>(
        url,
        { headers, method },
        {
          host: fingerprint.proxy.host,
          port: fingerprint.proxy.port,
          login: fingerprint.proxy.login,
          password: fingerprint.proxy.password,
        },
        fingerprint,
      );

      await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id);

      return moreSellerDetails;
    } catch (error) {
      if (error instanceof ApiNotFoundError) {
        return;
      }

      const delay = 15000;
      const message = `Get more seller details code ${sellerCode} error`;
      await helpers.delay(delay);

      if (error instanceof HttpConnectionError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, connection.id);

        await this.httpErrorLimitService.setLimit(
          connection.id,
          connection.limit ? --connection.limit : ErrorLimits.connection.limit,
        );

        if (!connection.limit) {
          this.loggerService.error(error, message);
        }

        return this.getMoreSellerDetails(sellerCode, workerId);
      }

      if (error instanceof ApiXSSProtectionError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, xss.id);

        await this.httpErrorLimitService.setLimit(xss.id, xss.limit ? --xss.limit : ErrorLimits.xss.limit);

        if (!xss.limit) {
          await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);
          this.loggerService.error(error, message);
        }

        await helpers.delay(delay / 2);

        return this.getMoreSellerDetails(sellerCode, workerId);
      }

      if (error instanceof ApiAccessError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, apiAccess.id);
        await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);

        await this.httpErrorLimitService.setLimit(
          apiAccess.id,
          apiAccess.limit ? --apiAccess.limit : ErrorLimits.apiAccess.limit,
        );

        if (!apiAccess.limit) {
          this.loggerService.error(error, message);
        }

        await helpers.delay(60000 - delay);

        return this.getMoreSellerDetails(sellerCode, workerId);
      }

      if (error instanceof ApiBadRequestError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, badRequest.id);
        await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);

        await this.httpErrorLimitService.setLimit(
          badRequest.id,
          badRequest.limit ? --badRequest.limit : ErrorLimits.badRequest.limit,
        );

        if (!badRequest.limit) {
          this.loggerService.error(error, message);
        }

        return this.getMoreSellerDetails(sellerCode, workerId);
      }

      if (error instanceof ApiInternalServerError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, internalServerError.id);

        await this.httpErrorLimitService.setLimit(
          internalServerError.id,
          internalServerError.limit ? --internalServerError.limit : ErrorLimits.internalServerError.limit,
        );

        if (!internalServerError.limit) {
          this.loggerService.error(error, message);
        }

        return this.getMoreSellerDetails(sellerCode, workerId);
      }

      if (error instanceof ApiServiceUnavailableError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, serviceUnavailable.id);

        await this.httpErrorLimitService.setLimit(
          serviceUnavailable.id,
          serviceUnavailable.limit ? --serviceUnavailable.limit : ErrorLimits.serviceUnavailable.limit,
        );

        if (!serviceUnavailable.limit) {
          this.loggerService.error(error, message);
        }

        await helpers.delay(60000 - delay);

        return this.getMoreSellerDetails(sellerCode, workerId);
      }

      await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id);

      this.loggerService.error(error, message);

      return this.getMoreSellerDetails(sellerCode, workerId);
    }
  }

  async update(data: ApiDataContactInfo, workerId: number, transaction: EntityManager) {
    const seller = await transaction.findOne(Seller, {
      where: { code: data.micrositeShortName || DefaultSellerProps.CODE },
    });

    if (seller && !seller.updated && seller.code !== DefaultSellerProps.CODE) {
      const moreDetails = await this.getMoreSellerDetails(seller.code, workerId);
      if (!moreDetails) return;

      const mappedMoreDetails = {
        commercialDataCode: String(moreDetails?.commercialDataId),
        activeSinceYear: moreDetails?.activeSinceYear,
        mainImageUrl: moreDetails?.multimedias?.mainImage,
        mainTrademarkUrl: moreDetails?.multimedias?.trademarks?.mainTrademark,
        agencyUrl: moreDetails?.agencyWebUrl,
        corporatePhrase: data?.corporatePhrase?.text,
        corporateVideoUrl: data?.corporateVideo?.url,
        licenseCode: data?.licenseCode,
        agencyLogo: data?.agencyLogo,
        externalReference: data?.externalReference,
        isBank: data?.agencyIsABank,
        professional: data?.professional,
      };

      let address: SellerAddressEntity = null;
      let defaultTypology: RealEstateTypes = null;
      let defaultOperation: RealEstateOperationTypes = null;

      if (data?.address) {
        address = {
          streetName: data.address?.streetName,
          streetNumber: data.address?.streetNumber && String(data.address.streetNumber),
          locationName: data.address?.locationName,
          postalCode: data.address?.postalCode,
        };
      }

      if (moreDetails?.defaultOperation) {
        const operation = await transaction.findOne(RealEstateOperationTypes, {
          where: { type: moreDetails.defaultOperation },
        });
        if (operation) {
          defaultOperation = operation;
        }
      }

      if (moreDetails?.defaultTypology) {
        const type = await transaction.findOne(RealEstateTypes, { where: { type: moreDetails.defaultTypology } });
        if (type) {
          defaultTypology = type;
        }
      }

      await transaction.save(Seller, {
        id: seller.id,
        address,
        updated: true,
        details: { ...mappedMoreDetails, defaultOperation, defaultTypology },
      });
    }
  }
}
