import { Response, FetchError, RequestInit } from 'node-fetch';
import { BuildError } from 'src/libs/types';

export class NodeFetchError extends FetchError {
  private response: Response;
  private body: string;
  private request: RequestInit;

  constructor(response: Response, requestInit?: RequestInit, body?: string) {
    super(`Request to ${response?.url} status: ${response?.status} reason ${response?.statusText}`, response?.type);
    this.response = this.formatResponse(response);
    this.request = requestInit;
    this.body = this.formatBody(body);
  }

  private formatBody(body: string) {
    return body?.length > 2000 ? 'request body too long' : body;
  }

  private formatResponse(response: Response): Response {
    return {
      status: response?.status,
      statusText: response?.statusText,
      headers: response?.headers?.raw() || [],
      url: response?.url,
      ok: response?.ok,
      size: response?.size,
      redirected: response?.redirected,
      timeout: response?.timeout,
      type: response?.type,
    } as unknown as Response;
  }

  toJSON(): BuildError {
    return {
      stack: this.stack,
      response: {
        status: this.response?.status,
        statusText: this.response?.statusText,
        headers: this.response?.headers,
        url: this.response?.url,
        ok: this.response?.ok,
        size: this.response?.size,
        redirected: this.response?.redirected,
        timeout: this.response?.timeout,
        type: this.response?.type,
        body: this.body,
      } as unknown as Response,
      request: this.request,
    };
  }
}
