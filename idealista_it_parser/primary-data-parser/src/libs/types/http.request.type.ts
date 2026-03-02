import { HttpRequestLogs, RequestFingerprint } from 'src/database/entities';
import { HttpMethods, OperationTypes, PropertyTypes } from '.';

export interface HttpRequestLogsEntity {
  url: string;
  method: string;
  headers?: any;
  body?: any;
  requestFingerprint?: RequestFingerprint;
  error?: RequestErrorEntity;
  isSuccess?: boolean;
}

export interface SearchCombination {
  propertyType: PropertyTypes;
  operation: OperationTypes;
}

export interface SearchCombinationsProcessedEntity {
  propertyType?: PropertyTypes;
  operation?: OperationTypes;
  isComplete?: boolean;
  page?: number;
  totalPages?: number;
  totalCount?: number;
  itemsPerPage?: number;
}

export interface RequestErrorEntity {
  message?: string;
  statusText?: string;
  status?: string;
  headers?: any;
  code?: string;
  data?: any;
  history?: HttpRequestLogs;
}

export interface FetchRequestParameters {
  url: string;
  headers: {
    [key: string]: string;
  };
  body?: any;
  method: HttpMethods;
}

export interface ApiAccessHeaders {
  'user-tracking-id': string;
  seed: string;
  'user-agent': string;
  authorization: string;
  signature: string;
  device_identifier: string;
}
