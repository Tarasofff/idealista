import { Injectable } from '@nestjs/common';
import { validate } from 'class-validator';
import { domain } from 'src/core/constants';
import {
  ApiValidationError,
  HttpConnectionError,
  ApiXSSProtectionError,
  ApiAccessError,
  ApiBadRequestError,
  ApiInternalServerError,
  ApiServiceUnavailableError,
} from 'src/core/errors';
import helpers from 'src/core/helpers';
import { RequestFingerprint } from 'src/database/entities';
import {
  IdealistaAuthorizationFormData,
  IdealistaAuthorizationData,
  AppConfig,
  IdealistaApiConfig,
  FetchRequestParameters,
} from 'src/libs/types';
import { ErrorLimits } from '../../constants';
import { ApiAccessTokenValidator } from '../../validator/access.token.validator';
import { ConfigService } from '@nestjs/config';
import { HeadersService } from '../headers/headers.service';
import { HttpErrorLimitService } from '../http-error-limit/http.error.limit.service';
import { FetchService } from 'src/app/fetch/service/fetch/fetch.service';
import { ConsoleLoggerService } from 'src/app/logger/service/console-logger/console.logger.service';

@Injectable()
export class ApiAuthService {
  private idealistaApi: IdealistaApiConfig;

  constructor(
    private readonly configService: ConfigService<AppConfig>,
    private readonly fetchService: FetchService,
    private readonly requestHeadersService: HeadersService,
    private readonly httpErrorLimitService: HttpErrorLimitService,
    private readonly loggerService: ConsoleLoggerService,
  ) {
    this.idealistaApi = this.configService.get<IdealistaApiConfig>('idealistaApi');
  }

  private async fetchRequestParameters(fingerprint: RequestFingerprint): Promise<FetchRequestParameters> {
    const defaultHeaders = this.requestHeadersService.getDefaultHeaders();

    const basicToken = this.requestHeadersService.getIdealistaAppBasicToken(
      this.idealistaApi.apiKey,
      this.idealistaApi.appPassword,
    );

    const headers = {
      ...defaultHeaders,
      authorization: basicToken,
      'content-type': 'application/x-www-form-urlencoded',
      'accept-encoding': 'gzip',
      device_identifier: fingerprint.deviceIdentifier,
      'user-agent': fingerprint.userAgent.agent,
    };

    const body: IdealistaAuthorizationFormData = {
      grant_type: 'client_credentials',
      scope: 'write',
    };

    const url = `https://${domain}/api/oauth/token`;
    const method = 'POST';

    return { url, headers: headers, body: body, method };
  }

  async auth(fingerprint: RequestFingerprint) {
    const { url, headers, body, method } = await this.fetchRequestParameters(fingerprint);

    const { connection, apiAccess, badRequest, internalServerError, xss, serviceUnavailable } =
      await this.httpErrorLimitService.getAllErrorsLimits(fingerprint.proxy.id);

    try {
      const accessData = await this.fetchService.fetch<IdealistaAuthorizationData>(
        url,
        {
          method,
          body: helpers.getSearchParams(body),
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

      const accessDataValidation = new ApiAccessTokenValidator(accessData);
      const errors = await validate(accessDataValidation);

      if (errors.length > 0) {
        throw new ApiValidationError({ errors, accessData });
      }

      return accessData;
    } catch (error) {
      const delay = 15000;
      const message = 'Idealista auth error';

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

        return this.auth(fingerprint);
      }

      if (error instanceof ApiXSSProtectionError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, xss.id);

        await this.httpErrorLimitService.setLimit(xss.id, xss.limit ? --xss.limit : ErrorLimits.xss.limit);

        if (!xss.limit) {
          this.loggerService.error(error, message);
        }

        return this.auth(fingerprint);
      }

      if (error instanceof ApiValidationError) {
        this.loggerService.error(error, message);

        return this.auth(fingerprint);
      }

      if (error instanceof ApiAccessError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, apiAccess.id);

        await this.httpErrorLimitService.setLimit(
          apiAccess.id,
          apiAccess.limit ? --apiAccess.limit : ErrorLimits.apiAccess.limit,
        );

        if (!apiAccess.limit) {
          this.loggerService.error(error, message);
        }

        await helpers.delay(60000 - delay);

        return this.auth(fingerprint);
      }

      if (error instanceof ApiBadRequestError) {
        await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id, badRequest.id);

        await this.httpErrorLimitService.setLimit(
          badRequest.id,
          badRequest.limit ? --badRequest.limit : ErrorLimits.badRequest.limit,
        );

        if (!badRequest.limit) {
          this.loggerService.error(error, message);
        }

        return this.auth(fingerprint);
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

        return this.auth(fingerprint);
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

        return this.auth(fingerprint);
      }

      await this.httpErrorLimitService.resetAllLimitsExclude(fingerprint.proxy.id);

      this.loggerService.error(error, message);

      return this.auth(fingerprint);
    }
  }
}
