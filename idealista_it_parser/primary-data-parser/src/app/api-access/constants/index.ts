import { ErrorTypes, HttpErrorLimit, HttpErrorLimitFields } from 'src/libs/types';

export const ErrorLimits: HttpErrorLimit<HttpErrorLimitFields> = {
  connection: {
    type: ErrorTypes.CONNECTION,
    limit: 25,
  },
  xss: {
    type: ErrorTypes.API_XSS_ATTACK_ERROR,
    limit: 4,
  },
  badRequest: {
    type: ErrorTypes.BAD_REQUEST,
    limit: 5,
  },
  apiAccess: {
    type: ErrorTypes.API_ACCESS,
    limit: 5,
  },
  internalServerError: {
    type: ErrorTypes.INTERNAL_SERVER_ERROR,
    limit: 10,
  },
  serviceUnavailable: {
    type: ErrorTypes.SERVICE_UNAVAILABLE,
    limit: 10,
  },
};
