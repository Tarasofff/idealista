import { Injectable } from '@nestjs/common';
import { RequestFingerprint, SearchCombinationsProcessed } from 'src/database/entities';
import { AdsService } from 'src/app/ads/service/ads/ads.service';
import { ApiDataRealEstateAd, ApiDataSummary, FetchRequestParameters } from 'src/libs/types';
import { ApiResponseAdValidator, ApiResponseElementListValidator } from '../../validator/api.response.data.validator';
import { validate } from 'class-validator';
import { ParserManagerService } from '../parser-manager/parser.manager.service';
import { FingerprintService } from 'src/app/api-access/service/fingerprint/fingerprint.service';
import { HeadersService } from 'src/app/api-access/service/headers/headers.service';
import helpers from 'src/core/helpers';
import { domain, countryCode } from 'src/core/constants';
import {
  ApiAccessError,
  ApiBadRequestError,
  ApiInternalServerError,
  ApiNotFoundError,
  ApiServiceUnavailableError,
  ApiUnauthorizedError,
  ApiValidationError,
  ApiXSSProtectionError,
  HttpConnectionError,
} from 'src/core/errors';
import { ErrorLimits } from 'src/app/api-access/constants';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { HttpErrorLimitService } from 'src/app/api-access/service/http-error-limit/http.error.limit.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';

@Injectable()
export class ParserService {
  constructor(
    private readonly requestFingerprintService: FingerprintService,
    private readonly fetchService: FetchService,
    private readonly adsService: AdsService,
    private readonly parserManagerService: ParserManagerService,
    private readonly headersService: HeadersService,
    private readonly httpErrorLimitService: HttpErrorLimitService,
    private readonly loggerService: ConsoleLoggerService,
  ) {}

  async fetchRequestParameters(
    fingerprint: RequestFingerprint,
    combination: SearchCombinationsProcessed,
    locationId: string,
    page: number,
  ): Promise<FetchRequestParameters> {
    const mappedQueryParams = helpers.mapDataToSortSearchParams({
      adIds: '',
      t: fingerprint.deviceIdentifier,
      k: fingerprint.apiKey,
    });
    const mappedBody = helpers.mapDataToSortSearchParams({
      maxItems: '30',
      propertyType: combination.propertyType,
      locationId,
      sort: 'desc',
      params: '{}',
      operation: combination.operation,
      numPage: String(page),
      locale: 'en',
      order: 'weigh',
      quality: 'high',
      gallery: 'true',
    });
    const method = 'POST';

    const {
      seed,
      signature,
      authorization,
      'user-agent': UserAgent,
      device_identifier,
    } = await this.headersService.getAccessHeaders(
      fingerprint,
      method,
      mappedQueryParams.sortSearchParams,
      mappedBody.sortSearchParams,
    );

    const defaultHeaders = this.headersService.getDefaultHeaders();

    const mergedHeaders = {
      ...defaultHeaders,
      seed,
      signature,
      authorization,
      device_identifier,
      'user-agent': UserAgent,
      'content-type': 'application/x-www-form-urlencoded',
      'accept-encoding': 'gzip',
    };

    const url = `https://${domain}/api/3.5/${countryCode}/search?${mappedQueryParams.searchParams}`;

    return { url, headers: mergedHeaders, body: mappedBody.searchParams, method };
  }

  private async savePage(elementList: ApiDataRealEstateAd[], combination: SearchCombinationsProcessed) {
    for (const element of elementList) {
      const primaryDataValid = new ApiResponseAdValidator(
        element?.propertyCode,
        element?.country,
        element?.province,
        element?.municipality,
      );
      const errors = await validate(primaryDataValid);

      if (errors.length > 0) {
        this.loggerService.error(errors, `Primary data validation error: ${errors}`);
      } else {
        await this.adsService.processingAd(element, combination.propertyType, combination.operation);
      }
    }
  }

  private async processingLocation(
    workerId: number,
    combination: SearchCombinationsProcessed,
    locationCode: string,
    locationProcessedId: number,
    page: number,
  ): Promise<void> {
    await this.parserManagerService.updateSearchCombination(combination.id, {
      page,
      propertyType: combination.propertyType,
      operation: combination.operation,
    });

    const fingerprint = await this.requestFingerprintService.getFingerprint(workerId);

    const { url, headers, body, method } = await this.fetchRequestParameters(
      fingerprint,
      combination,
      locationCode,
      page,
    );

    const { connection, apiAccess, badRequest, internalServerError, xss, serviceUnavailable } =
      await this.httpErrorLimitService.getAllErrorsLimits(fingerprint.proxy.id);

    try {
      await this.requestFingerprintService.setUsageLimit(fingerprint.id, --fingerprint.usageLimit);

      const apiDataSummary = await this.fetchService.fetch<ApiDataSummary>(
        url,
        {
          method,
          body,
          headers,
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

      await this.parserManagerService.updateSearchCombination(combination.id, {
        totalPages: apiDataSummary?.totalPages,
        totalCount: apiDataSummary?.total,
        itemsPerPage: apiDataSummary?.itemsPerPage,
      });

      const elementListValid = new ApiResponseElementListValidator(apiDataSummary);
      const errors = await validate(elementListValid);

      if (errors.length > 0) {
        throw new ApiValidationError(`Element list validation error: ${helpers.textPrettify(errors)}`);
      } else {
        if (apiDataSummary.elementList?.length) {
          await this.savePage(apiDataSummary.elementList, combination);
        }

        if (apiDataSummary.totalPages > page && apiDataSummary.actualPage === page) {
          const nextPage = ++page;
          return this.processingLocation(workerId, combination, locationCode, locationProcessedId, nextPage);
        }
      }

      await this.parserManagerService.setSearchCombinationComplete(combination.id);
    } catch (error) {
      if (error instanceof ApiNotFoundError && error.body?.message?.includes('locationId')) {
        await this.parserManagerService.setLocationProcessedComplete(locationProcessedId);
        await this.parserManagerService.setInactiveLocation(locationProcessedId);
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id);
        return;
      }

      const message = `Save primary data on location: ${locationCode} page: ${page} error`;
      const delay = 15000;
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

        return this.processingLocation(workerId, combination, locationCode, locationProcessedId, page);
      }

      if (error instanceof ApiXSSProtectionError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, xss.id);

        await this.httpErrorLimitService.setLimit(xss.id, xss.limit ? --xss.limit : ErrorLimits.xss.limit);

        if (!xss.limit) {
          await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);
          this.loggerService.error(error, message);
        }

        await helpers.delay(delay / 2);

        return this.processingLocation(workerId, combination, locationCode, locationProcessedId, page);
      }

      if (error instanceof ApiAccessError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, apiAccess.id);

        await this.httpErrorLimitService.setLimit(
          apiAccess.id,
          apiAccess.limit ? --apiAccess.limit : ErrorLimits.apiAccess.limit,
        );

        await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);

        if (!apiAccess.limit) {
          this.loggerService.error(error, message);
        }

        await helpers.delay(60000 - delay);

        return this.processingLocation(workerId, combination, locationCode, locationProcessedId, page);
      }

      if (error instanceof ApiBadRequestError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, badRequest.id);

        await this.httpErrorLimitService.setLimit(
          badRequest.id,
          badRequest.limit ? --badRequest.limit : ErrorLimits.badRequest.limit,
        );

        await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);

        if (!badRequest.limit) {
          this.loggerService.error(error, message);
        }

        if (badRequest.limit) {
          return this.processingLocation(workerId, combination, locationCode, locationProcessedId, page);
        } else {
          await this.parserManagerService.setSearchCombinationComplete(combination.id);
          return;
        }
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

        if (internalServerError.limit) {
          const nextPage = ++page;
          return this.processingLocation(workerId, combination, locationCode, locationProcessedId, nextPage);
        } else {
          await this.parserManagerService.setSearchCombinationComplete(combination.id);
          return;
        }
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

        return this.processingLocation(workerId, combination, locationCode, locationProcessedId, page);
      }

      if (error instanceof ApiUnauthorizedError) {
        await this.requestFingerprintService.setUsageLimit(fingerprint.id, 0);
        return this.processingLocation(workerId, combination, locationCode, locationProcessedId, page);
      }

      await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id);

      this.loggerService.error(error, message);

      return this.processingLocation(workerId, combination, locationCode, locationProcessedId, page);
    }
  }

  async run(workerId: number) {
    const startFrom = await this.parserManagerService.getLastLocationProcessed(workerId);

    for (const combination of startFrom.combinations) {
      const isLocationProcessedComplete = await this.parserManagerService.isLocationProcessedComplete(startFrom.id);

      if (!isLocationProcessedComplete) {
        await this.processingLocation(
          workerId,
          combination,
          startFrom.location.locationCode,
          startFrom.id,
          combination.page,
        );
      } else {
        break; // Этот блок происходит только на 1й комбинации в случае если локация 404
      }

      await helpers.delay(helpers.getRandomNumber(250, 500));
    }

    await this.parserManagerService.setAdsToCheckHistory(
      startFrom.location.locationCode,
      startFrom.location.countryCode,
    );

    await this.parserManagerService.setLocationProcessedComplete(startFrom.id);
  }
}
