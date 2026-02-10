import { API_BASE_URL } from './api.constants'

type RequestConfig = {
  body?: unknown
  signal?: AbortSignal
  headers?: Record<string, string>
}

class HttpClient {
  private readonly baseURL: string

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  private async request<T>(
    method: string,
    path: string,
    config?: RequestConfig,
  ): Promise<T> {
    const response = await fetch(`${this.baseURL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...config?.headers,
      },
      body: config?.body ? JSON.stringify(config.body) : undefined,
      signal: config?.signal,
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }

  get<T>(path: string, signal?: AbortSignal) {
    return this.request<T>('GET', path, { signal })
  }

  post<T>(path: string, body: unknown, signal?: AbortSignal) {
    return this.request<T>('POST', path, { body, signal })
  }
}

export const httpClient = new HttpClient(API_BASE_URL)
