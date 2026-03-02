import { RequestInit, Response } from 'node-fetch';
import {
  ApiAccessError,
  ApiBadRequestError,
  ApiInternalServerError,
  ApiUnauthorizedError,
  ApiServiceUnavailableError,
  ApiForbiddenError,
  ApiNotFoundError,
  HttpConnectionError,
} from 'src/core/errors';

export type HttpMethods = 'POST' | 'GET';

interface FetchMethod {
  method: HttpMethods;
}

export interface ProxyAuth {
  host: string;
  port: number;
  login: string;
  password: string;
}

export interface ProxyOptions extends ProxyAuth {
  workers: number;
}

export interface ProxyConfig {
  [key: number]: ProxyOptions;
}

export type FetchOptions = Omit<RequestInit, 'method' | 'agent' | 'timeout'> & FetchMethod;

export interface BuildFetchError {
  stack: string;
  response: Response & { body: any };
  request: RequestInit;
}

export type CustomErrorClass =
  | typeof ApiAccessError
  | typeof ApiBadRequestError
  | typeof ApiInternalServerError
  | typeof ApiUnauthorizedError
  | typeof ApiServiceUnavailableError
  | typeof ApiForbiddenError
  | typeof ApiNotFoundError
  | typeof HttpConnectionError;
