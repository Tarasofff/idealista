import {
  ApiAccessError,
  ApiBadRequestError,
  ApiForbiddenError,
  ApiInternalServerError,
  ApiNotFoundError,
  ApiServiceUnavailableError,
  ApiUnauthorizedError,
  HttpConnectionError,
} from 'src/core/errors';

export const connectionErrorMessages = [
  'ConnectionRefused',
  'Premature close',
  'self-signed certificate in certificate chain',
  'socket hang up',
  'tunneling socket could not be established',
  'ERR_STREAM_PREMATURE_CLOSE',
  'SocksClient internal error',
  'ECONNREFUSED',
  'Proxy connection timed out',
  'ECONNRESET',
  'EHOSTUNREACH',
  'NotAllowed',
  'ETIMEDOUT',
  'TLS connection',
];

export const mapErrorClassesByStatusCode = {
  407: ApiAccessError,
  400: ApiBadRequestError,
  500: ApiInternalServerError,
  401: ApiUnauthorizedError,
  503: ApiServiceUnavailableError,
  403: ApiForbiddenError,
  404: ApiNotFoundError,
  502: HttpConnectionError,
};

export const expectedErrorStatuses = [404, 401];
