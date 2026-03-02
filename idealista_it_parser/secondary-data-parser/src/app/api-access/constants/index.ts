import { ErrorTypes, HttpErrorLimit, HttpErrorLimitFields } from 'src/libs/types';

export const ErrorLimits: HttpErrorLimit<HttpErrorLimitFields> = {
  connection: {
    type: ErrorTypes.CONNECTION,
    limit: 10,
  },
  xss: {
    type: ErrorTypes.API_XSS_ATTACK_ERROR,
    limit: 2,
  },
  badRequest: {
    type: ErrorTypes.BAD_REQUEST,
    limit: 3,
  },
  apiAccess: {
    type: ErrorTypes.API_ACCESS,
    limit: 3,
  },
  internalServerError: {
    type: ErrorTypes.INTERNAL_SERVER_ERROR,
    limit: 5,
  },
  serviceUnavailable: {
    type: ErrorTypes.SERVICE_UNAVAILABLE,
    limit: 5,
  },
};
