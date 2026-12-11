import type { ApiResponse, MarketOverview } from '../types/market';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');
const API_PREFIX = '/api/v1';

export class ApiError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = 'ApiError';
  }
}

async function get<T>(path: string, signal?: AbortSignal): Promise<ApiResponse<T>> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${API_PREFIX}${path}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new ApiError('Cannot reach the StrikeDesk API. Check that the backend is running.');
  }

  if (!response.ok) {
    throw new ApiError(`StrikeDesk API returned ${response.status}.`, response.status);
  }

  try {
    return (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiError('The StrikeDesk API returned an invalid response.');
  }
}

export function fetchMarketOverview(signal?: AbortSignal) {
  return get<MarketOverview>('/market/overview', signal);
}
