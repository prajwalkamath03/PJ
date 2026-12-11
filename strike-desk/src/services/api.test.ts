import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, fetchMarketOverview } from './api';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchMarketOverview', () => {
  it('returns the API envelope for a successful response', async () => {
    const payload = {
      data: {
        indices: [
          { symbol: 'NIFTY 50', name: 'Nifty 50 Index', last_price: 24812.35, change: 167.8, change_percent: 0.68, currency: 'INR' },
          { symbol: 'BANK NIFTY', name: 'Nifty Bank Index', last_price: 52438.7, change: -126.4, change_percent: -0.24, currency: 'INR' },
        ],
        virtual_balance: 100000,
        day_pnl: 0,
        open_positions: 0,
        available_margin: 100000,
      },
      meta: { source: 'mock', simulated: true, generated_at: '2026-12-12T00:00:00Z', market_status: 'CLOSED', timezone: 'Asia/Kolkata' },
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(payload), { status: 200 })));
    const result = await fetchMarketOverview();
    expect(result.data.virtual_balance).toBe(100000);
    expect(result.data.indices).toHaveLength(2);
    expect(result.meta.simulated).toBe(true);
  });

  it('surfaces non-success HTTP responses', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 503 })));
    await expect(fetchMarketOverview()).rejects.toBeInstanceOf(ApiError);
  });

  it('surfaces network failures with a useful message', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    await expect(fetchMarketOverview()).rejects.toThrow('Cannot reach the StrikeDesk API');
  });
});
