export default class HttpClient {
  static baseUrl = 'https://rightwheel-production.up.railway.app/';

  private static async request<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return response.json() as Promise<T>;
  }

  static get<T = unknown>(
    endPoint: string,
    params?: Record<string, string | number | boolean | (string | number | boolean)[]>,
  ): Promise<T> {
    const searchParams = new URLSearchParams();

    Object.entries(params ?? {}).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => searchParams.append(key, String(item)));
      } else {
        searchParams.append(key, String(value));
      }
    });

    const query = searchParams.size > 0 ? `?${searchParams.toString()}` : '';

    return this.request<T>(`${this.url(endPoint)}${query}`);
  }

  static post<T = unknown>(endPoint: string, body: object): Promise<T> {
    return this.request<T>(this.url(endPoint), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  static put<T = unknown>(endPoint: string, body: object): Promise<T> {
    return this.request<T>(this.url(endPoint), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  static delete<T = unknown>(endPoint: string): Promise<T> {
    return this.request<T>(this.url(endPoint), {
      method: 'DELETE',
    });
  }

  private static url(endPoint: string): string {
    return `${this.baseUrl.replace(/\/+$/, '')}/${endPoint.replace(/^\/+/, '')}`;
  }
}
