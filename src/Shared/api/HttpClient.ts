export type QueryParams = Record<string, string | number | boolean | null | undefined>;

export interface RequestOptions extends Omit<RequestInit, 'body' | 'method'> {
  query?: QueryParams;
}

export interface DeleteOptions<TBody = unknown> extends RequestOptions {
  body?: TBody;
}

export class HttpError extends Error {
  public readonly status: number;
  public readonly responseBody: string;

  constructor(message: string, status: number, responseBody: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.responseBody = responseBody;
  }
}

export class HttpClient {
  #baseUrl: string;
  #defaultHeaders: HeadersInit;

  constructor(baseUrl: string, defaultHeaders: HeadersInit = {}) {
    this.#baseUrl = baseUrl.replace(/\/+$/, '');
    this.#defaultHeaders = defaultHeaders;
  }

  get<TResponse>(path: string, options: RequestOptions = {}): Promise<TResponse> {
    return this.#request<TResponse>('GET', path, undefined, options);
  }

  post<TResponse, TBody = unknown>(
    path: string,
    body: TBody,
    options: RequestOptions = {},
  ): Promise<TResponse> {
    return this.#request<TResponse>('POST', path, body, options);
  }

  put<TResponse, TBody = unknown>(
    path: string,
    body: TBody,
    options: RequestOptions = {},
  ): Promise<TResponse> {
    return this.#request<TResponse>('PUT', path, body, options);
  }

  delete<TResponse, TBody = unknown>(
    path: string,
    options: DeleteOptions<TBody> = {},
  ): Promise<TResponse> {
    const { body, ...requestOptions } = options;
    return this.#request<TResponse>('DELETE', path, body, requestOptions);
  }

  async #request<TResponse, TBody = unknown>(
    method: string,
    path: string,
    body: TBody | undefined,
    options: RequestOptions,
  ): Promise<TResponse> {
    const { query, ...fetchOptions } = options;
    const url = this.#createUrl(path, query);
    const headers = new Headers(this.#defaultHeaders);

    new Headers(options.headers).forEach((value, key) => headers.set(key, value));
    headers.set('Accept', headers.get('Accept') ?? 'application/json');

    const hasBody = body !== undefined;
    if (hasBody && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(url, {
      ...fetchOptions,
      method,
      headers,
      body: hasBody ? JSON.stringify(body) : undefined,
    });

    const responseBody = await response.text();
    if (!response.ok) {
      throw new HttpError(
        `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        responseBody,
      );
    }

    if (!responseBody) {
      return undefined as TResponse;
    }

    return JSON.parse(responseBody) as TResponse;
  }

  #createUrl(path: string, query?: QueryParams): string {
    const normalizedPath = path.replace(/^\/+/, '');
    const url = new URL(
      `${this.#baseUrl}/${normalizedPath}`,
      typeof window === 'undefined' ? undefined : window.location.origin,
    );

    for (const [key, value] of Object.entries(query ?? {})) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }

    return url.toString();
  }
}
