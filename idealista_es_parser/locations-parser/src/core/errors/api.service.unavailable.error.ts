import { Response, RequestInit } from 'node-fetch';
import helpers from '../helpers';

export class ApiServiceUnavailableError extends Error {
  response: Response;
  body: any;
  request: RequestInit;

  constructor(message: string, response?: Response, request?: RequestInit, body?: string) {
    super(message);
    this.response = response;
    this.request = request;
    this.body = helpers.isJSONStringAnObject(body) ? JSON.parse(body) : body;
  }
}
