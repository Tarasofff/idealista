export enum ErrorTypes {
  CONNECTION = 'connection',
  BAD_REQUEST = 'bad_request',
  API_ACCESS = 'api_access',
  INTERNAL_SERVER_ERROR = 'internal_server_error',
  API_XSS_ATTACK_ERROR = 'xss_attack',
  SERVICE_UNAVAILABLE = 'service_unavailable',
}

export interface HttpErrorLimitOptions {
  type: ErrorTypes;
  limit: number;
}

export type HttpErrorLimit<T extends string> = {
  [key in T]: HttpErrorLimitOptions;
};

export type HttpErrorTypeValue = (typeof ErrorTypes)[keyof typeof ErrorTypes];

export type HttpErrorLimitFields =
  | 'connection'
  | 'xss'
  | 'badRequest'
  | 'apiAccess'
  | 'internalServerError'
  | 'serviceUnavailable';
