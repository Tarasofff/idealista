import { Response, FetchError, RequestInit } from 'node-fetch';
import { BuildFetchError } from 'src/libs/types';

export class NodeFetchError extends FetchError {
  response: Response;
  body: string;
  request: RequestInit;

  constructor(response: Response, requestInit?: RequestInit, body?: string) {
    super(
      `Request to ${response?.url}; Method: ${requestInit.method}; Status: ${response?.status}; Status text: ${response?.statusText};`,
      response?.type,
    );
    this.response = this.formatResponse(response);
    this.request = requestInit;
    this.body = this.formatBody(body);
  }

  private formatBody(body: string) {
    const maxBodyLength = 2000;
    return body.length > maxBodyLength ? body.slice(0, maxBodyLength) + '...response body too long' : body;
  }

  private formatResponse(response: Response): Response {
    return {
      status: response?.status,
      statusText: response?.statusText,
      headers: response?.headers?.raw(),
      url: response?.url,
      ok: response?.ok,
      size: response?.size,
      redirected: response?.redirected,
      timeout: response?.timeout,
      type: response?.type,
    } as unknown as Response;
  }

  toJSON(): BuildFetchError {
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
