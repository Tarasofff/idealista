import { Injectable, OnModuleInit } from '@nestjs/common';
import { ApiLocationsResponse, AppConfig, FetchRequestParameters, IdealistaApiConfig, ProxyAuth } from 'src/libs/types';
import helpers from 'src/core/helpers';
import { LocationsService } from 'src/app/locations/service/locations.service';
import { ApiResponseLocationsValidator } from '../../validator/api.response.data.validator';
import { validate } from 'class-validator';
import { ParserManagerService } from '../parser-manager/parser.manager.service';
import { ConfigService } from '@nestjs/config';
import { RequestFingerprint } from 'src/database/entities';
import { countryCode, domain } from 'src/core/constants';
import { WorkService } from 'src/app/parser/service/work/work.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';
import { FingerprintService } from 'src/app/api-access/service/fingerprint/fingerprint.service';
import { HeadersService } from 'src/app/api-access/service/headers/headers.service';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ErrorLimits } from 'src/app/api-access/constants';
import {
  HttpConnectionError,
  ApiXSSProtectionError,
  ApiAccessError,
  ApiBadRequestError,
  ApiInternalServerError,
  ApiServiceUnavailableError,
} from 'src/core/errors';
import { HttpErrorLimitService } from 'src/app/api-access/service/http-error-limit/http.error.limit.service';
import { ProxyService } from '../proxy/proxy.service';

@Injectable()
export class ParserService implements OnModuleInit {
  private idealistaAppConfig: IdealistaApiConfig;
  private proxy: ProxyAuth;

  constructor(
    private readonly fetchService: FetchService,
    private readonly fingerprintService: FingerprintService,
    private readonly locationsService: LocationsService,
    private readonly parserManagerService: ParserManagerService,
    private readonly configService: ConfigService<AppConfig>,
    private readonly headersService: HeadersService,
    private readonly proxyService: ProxyService,
    private readonly loggerService: ConsoleLoggerService,
    private readonly httpErrorLimitService: HttpErrorLimitService,
    private readonly workService: WorkService,
  ) {
    this.idealistaAppConfig = this.configService.get<IdealistaApiConfig>('idealistaApi');
    this.proxy = this.configService.get<ProxyAuth>('proxy');
  }

  async fetchRequestParameters(
    payload: { [key in 'locationId' | 'prefix']?: string },
    fingerprint: RequestFingerprint,
  ): Promise<FetchRequestParameters> {
    const { sortSearchParams, searchParams } = helpers.mapDataToSortSearchParams({
      ...payload,
      propertyType: 'homes',
      operation: 'sale',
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

    const url = `https://${domain}/api/3/${countryCode}/locations?${searchParams}`;

    return { url, headers: mergedHeaders, method: httpMethod };
  }

  private async processing(payload: { [key in 'locationId' | 'prefix']?: string }) {
    const fingerprint = await this.fingerprintService.getFingerprint();

    const { url, headers, method } = await this.fetchRequestParameters(payload, fingerprint);

    const { connection, apiAccess, badRequest, internalServerError, xss, serviceUnavailable } =
      await this.httpErrorLimitService.getAllErrorsLimits(fingerprint.proxy.id);

    try {
      await this.fingerprintService.setUsageLimit(fingerprint.id, --fingerprint.usageLimit);

      const locations = await this.fetchService.fetch<ApiLocationsResponse>(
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

      if (locations?.locations?.length && locations.total) {
        for (const location of locations.locations) {
          const divisible = new ApiResponseLocationsValidator(location?.divisible);
          const errors = await validate(divisible);
          if (errors.length > 0) {
            this.loggerService.error(helpers.textPrettify(errors), `Parse locations validation error: ${payload}`);
          } else if (location?.locationId) {
            if (location.divisible) {
              const payload = {
                locationId: location.locationId,
              };

              await this.processing(payload);
            } else {
              await this.locationsService.save(location.locationId);
            }
          }
        }
      } else if (payload?.locationId) {
        await this.locationsService.save(payload.locationId);
      }
    } catch (error) {
      const message = `Parse locations: ${payload} error`;
      const delay = 15000;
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

        return this.processing(payload);
      }

      if (error instanceof ApiXSSProtectionError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(xss.id);

        await this.httpErrorLimitService.setLimit(xss.id, xss.limit ? --xss.limit : ErrorLimits.xss.limit);

        if (!xss.limit) {
          await this.fingerprintService.setUsageLimit(fingerprint.id, 0);
          this.loggerService.error(error, message);
        }

        await helpers.delay(delay / 2);

        return this.processing(payload);
      }

      if (error instanceof ApiAccessError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(apiAccess.id);
        await this.fingerprintService.setUsageLimit(fingerprint.id, 0);

        await this.httpErrorLimitService.setLimit(
          apiAccess.id,
          apiAccess.limit ? --apiAccess.limit : ErrorLimits.apiAccess.limit,
        );

        if (!apiAccess.limit) {
          this.loggerService.error(error, message);
        }

        await helpers.delay(60000 - delay);

        return this.processing(payload);
      }

      if (error instanceof ApiBadRequestError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(badRequest.id);
        await this.fingerprintService.setUsageLimit(fingerprint.id, 0);

        await this.httpErrorLimitService.setLimit(
          badRequest.id,
          badRequest.limit ? --badRequest.limit : ErrorLimits.badRequest.limit,
        );

        if (!badRequest.limit) {
          this.loggerService.error(error, message);
        }

        return this.processing(payload);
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

        return this.processing(payload);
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

        return this.processing(payload);
      }

      await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id);

      this.loggerService.error(error, message);
    }
  }

  private async setup() {
    await this.workService.saveWorkRun();
    await this.proxyService.manageProxy(this.proxy);
  }

  async onModuleInit() {
    await this.setup();
    for (;;) {
      const worker = await this.workService.getWork();
      if (worker) {
        this.loggerService.info(`[${new Date().toISOString()}] START LOCATIONS PARSER`);

        const start = new Date().getTime();

        for (const combination of worker.searchCombinationsProcessed) {
          console.log(`[${new Date().toISOString()}] prefix: ${combination.prefix}`);

          const payload = {
            prefix: combination.prefix,
          };

          await this.processing(payload);
          await this.parserManagerService.setSearchCombinationComplete(combination.id);
        }
        const end = new Date().getTime();

        const executionTimeInMilliseconds = end - start;
        const executionTimeInMinutes = executionTimeInMilliseconds / (1000 * 60);

        this.loggerService.info(
          `[${new Date().toISOString()}] STOP LOCATIONS PARSER | RUN TIME: ${executionTimeInMinutes} min`,
        );
        await this.workService.close(worker.id);
      }
      await helpers.delay(300000);
    }
  }
}
