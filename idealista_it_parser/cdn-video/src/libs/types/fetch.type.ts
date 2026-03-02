import { RequestInit, Response } from 'node-fetch';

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

export type FetchOptions = Omit<RequestInit, 'method' | 'agent' | 'timeout'> & FetchMethod;

export interface BuildError {
  stack: string;
  response: Response & { body: any };
  request: RequestInit;
}
