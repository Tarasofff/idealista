import { Injectable } from '@nestjs/common';
import { DatabaseConnectionNames, countryCode, domain } from 'src/core/constants';
import helpers from 'src/core/helpers';
import { InjectRepository } from '@nestjs/typeorm';
import { AdsProcessed, RealEstateAd, RequestFingerprint } from 'src/database/entities';
import { Repository } from 'typeorm';
import { AdsService } from 'src/app/ads/service/ads/ads.service';
import {
  ApiDataRealEstateAd,
  ApiInactiveAdData,
  AppConfig,
  FetchRequestParameters,
  IdealistaApiConfig,
} from 'src/libs/types';
import { ParserManagerService } from '../parser-manager/parser.manager.service';
import { ConfigService } from '@nestjs/config';
import { ErrorLimits } from 'src/app/api-access/constants';
import { FingerprintService } from 'src/app/api-access/service/fingerprint/fingerprint.service';
import { HeadersService } from 'src/app/api-access/service/headers/headers.service';
import { HttpErrorLimitService } from 'src/app/api-access/service/http-error-limit/http.error.limit.service';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { SellerService } from 'src/app/ads/service/seller/seller.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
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
export class ParserService {
  private idealistaAppConfig: IdealistaApiConfig;

  constructor(
    @InjectRepository(RealEstateAd, DatabaseConnectionNames.ALL_REAL_ESTATE_ADS)
    private readonly realEstateAdRepository: Repository<RealEstateAd>,
    private readonly requestFingerprintService: FingerprintService,
    private readonly fetchService: FetchService,
    private readonly adsService: AdsService,
    private readonly parserManagerService: ParserManagerService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly headersService: HeadersService,
    private readonly httpErrorLimitService: HttpErrorLimitService,
    private readonly sellerService: SellerService,
    private readonly loggerService: ConsoleLoggerService,
  ) {
    this.idealistaAppConfig = this.configService.get<IdealistaApiConfig>('idealistaApi');
  }

  private async fetchRequestParameters(
    fingerprint: RequestFingerprint,
    adCode: string,
  ): Promise<FetchRequestParameters> {
    const { sortSearchParams, searchParams } = helpers.mapDataToSortSearchParams({
      language: 'en',
      quality: 'high',
      t: fingerprint.deviceIdentifier,
      k: this.idealistaAppConfig.apiKey,
    });

    const body = '';
    const httpMethod = 'GET';

    const accessHeaders = await this.headersService.getAccessHeaders(fingerprint, httpMethod, sortSearchParams, body);
    const defaultHeaders = this.headersService.getDefaultHeaders();

    const mergedHeaders = {
      ...defaultHeaders,
      ...accessHeaders,
      'accept-encoding': 'gzip',
      dnt: '0',
    };

    const url = `https://${domain}/api/3/${countryCode}/detail/${adCode}?${searchParams}`;

    return { url, headers: mergedHeaders, method: httpMethod, body };
  }

  private async processingAd(adProcessed: AdsProcessed, workerId: number) {
    const ad = await this.realEstateAdRepository.findOne({
      where: { id: adProcessed.adId, isActive: true, updated: false },
      relations: { contact: { seller: true } },
    });

    if (!ad) {
      return this.parserManagerService.deleteAdProcessed(adProcessed.id);
    }

    const fingerprint = await this.requestFingerprintService.getFingerprint(workerId);

    const { url, headers, method } = await this.fetchRequestParameters(fingerprint, ad.code);

    const { connection, apiAccess, badRequest, internalServerError, xss, serviceUnavailable } =
      await this.httpErrorLimitService.getAllErrorsLimits(fingerprint.proxy.id);

    try {
      await this.requestFingerprintService.setUsageLimit(fingerprint.id, --fingerprint.usageLimit);

      const adData = await this.fetchService.fetch<ApiDataRealEstateAd>(
        url,
        {
          headers,
          method,
        },
        {
          host: fingerprint.proxy.host,
          port: fingerprint.proxy.port,
          login: fingerprint.proxy.login,
          password: fingerprint.proxy.password,
        },
        fingerprint,
      );

      await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id);

      if (adData?.adid) {
        return await this.realEstateAdRepository.manager.transaction(async (transaction) => {
          await this.adsService.update(transaction, adData, ad, ad.contact.seller, ad.contact);

          if (adData?.contactInfo?.micrositeShortName) {
            await this.sellerService.update(adData.contactInfo, workerId, transaction);
          }

          await this.parserManagerService.deleteAdProcessed(adProcessed.id);
        });
      }
    } catch (error) {
      if (error instanceof ApiNotFoundError && typeof error.body === 'object') {
        const body: ApiInactiveAdData = error.body;

        if (body?.message?.toLowerCase()?.includes('not found')) {
          return await this.realEstateAdRepository.manager.transaction(async (transaction) => {
            await this.adsService.updateInactive(transaction, body, ad);

            if (body.ad?.contactInfo?.micrositeShortName) {
              await this.sellerService.update(body.ad.contactInfo, workerId, transaction);
            }

            await this.parserManagerService.deleteAdProcessed(adProcessed.id);
          });
        }
      }

      const delay = 15000;
      const message = `Update ad error on adId: ${adProcessed.adId}`;
      await helpers.delay(delay);

      if (error instanceof HttpConnectionError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(connection.id);

        await this.httpErrorLimitService.setLimit(
          connection.id,
          connection.limit ? --connection.limit : ErrorLimits.connection.limit,
        );

        if (!connection.limit) {
          this.loggerService.error(error, message);
        }

        return this.processingAd(adProcessed, workerId);
      }

      if (error instanceof ApiXSSProtectionError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(xss.id);

        await this.httpErrorLimitService.setLimit(xss.id, xss.limit ? --xss.limit : ErrorLimits.xss.limit);

        if (!xss.limit) {
          await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);
          this.loggerService.error(error, message);
        }

        await helpers.delay(delay / 2);

        return this.processingAd(adProcessed, workerId);
      }

      if (error instanceof ApiAccessError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(apiAccess.id);
        await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);

        await this.httpErrorLimitService.setLimit(
          apiAccess.id,
          apiAccess.limit ? --apiAccess.limit : ErrorLimits.apiAccess.limit,
        );

        if (!apiAccess.limit) {
          this.loggerService.error(error, message);
        }

        await helpers.delay(60000 - delay);

        return this.processingAd(adProcessed, workerId);
      }

      if (error instanceof ApiBadRequestError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(badRequest.id);
        await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);

        await this.httpErrorLimitService.setLimit(
          badRequest.id,
          badRequest.limit ? --badRequest.limit : ErrorLimits.badRequest.limit,
        );

        if (!badRequest.limit) {
          this.loggerService.error(error, message);
        }

        return this.processingAd(adProcessed, workerId);
      }

      if (error instanceof ApiInternalServerError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(internalServerError.id);

        await this.httpErrorLimitService.setLimit(
          internalServerError.id,
          internalServerError.limit ? --internalServerError.limit : ErrorLimits.internalServerError.limit,
        );

        if (!internalServerError.limit) {
          this.loggerService.error(error, message);
        }

        return this.processingAd(adProcessed, workerId);
      }

      if (error instanceof ApiServiceUnavailableError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(serviceUnavailable.id);

        await this.httpErrorLimitService.setLimit(
          serviceUnavailable.id,
          serviceUnavailable.limit ? --serviceUnavailable.limit : ErrorLimits.serviceUnavailable.limit,
        );

        if (!serviceUnavailable.limit) {
          this.loggerService.error(error, message);
        }

        await helpers.delay(60000 - delay);

        return this.processingAd(adProcessed, workerId);
      }

      await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id);

      this.loggerService.error(error, message);
    }
  }

  async run(workerId: number) {
    const adProcessed = await this.parserManagerService.getAdProcessed(workerId);

    if (adProcessed) {
      return this.processingAd(adProcessed, workerId);
    }

    await helpers.delay(120000);
  }
}
