export type MarketStatus = 'OPEN' | 'CLOSED' | 'UNKNOWN';

export interface IndexQuote {
  symbol: 'NIFTY 50' | 'BANK NIFTY';
  name: string;
  last_price: number;
  change: number;
  change_percent: number;
  currency: 'INR';
}

export interface MarketOverview {
  indices: IndexQuote[];
  virtual_balance: number;
  day_pnl: number;
  open_positions: number;
  available_margin: number;
}

export interface ApiMetadata {
  source: 'mock';
  simulated: true;
  generated_at: string;
  market_status: MarketStatus;
  timezone: 'Asia/Kolkata';
}

export interface ApiResponse<T> {
  data: T;
  meta: ApiMetadata;
}
