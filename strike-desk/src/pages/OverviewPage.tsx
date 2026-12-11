import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, ChevronDown, Gauge, MoreHorizontal, RefreshCw, Search, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import { Alert, Button, Dropdown, Input, Segmented, Spin, Tag } from 'antd';
import MiniChart from '../components/dashboard/MiniChart';
import MetricCard from '../components/dashboard/MetricCard';
import { fetchMarketOverview } from '../services/api';
import type { ApiMetadata, MarketOverview } from '../types/market';

type Instrument = 'NIFTY 50' | 'BANK NIFTY';

export default function OverviewPage({ instrument, setInstrument }: {
  instrument: Instrument; setInstrument: (value: Instrument) => void;
}) {
  const [range, setRange] = useState('1D');
  const [query, setQuery] = useState('');
  const [overview, setOverview] = useState<MarketOverview | null>(null);
  const [metadata, setMetadata] = useState<ApiMetadata | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setOverview(null);
    setMetadata(null);
    fetchMarketOverview(controller.signal)
      .then(response => {
        setOverview(response.data);
        setMetadata(response.meta);
      })
      .catch(reason => {
        if (reason instanceof DOMException && reason.name === 'AbortError') return;
        setError(reason instanceof Error ? reason.message : 'Unable to load market overview.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [retryCount]);

  const numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 });
  const moneyFormat = (value: number) => '₹' + numberFormat.format(value);
  const selectedQuote = overview?.indices.find(item => item.symbol === instrument);
  const filteredWatchlist = (overview?.indices ?? []).filter(item =>
    item.symbol.toLowerCase().includes(query.toLowerCase()) || item.name.toLowerCase().includes(query.toLowerCase())
  );
  return <div className="page-content">
    <div className="page-heading">
      <div><div className="eyebrow">MARKET OVERVIEW <span className="mock-dot" /> {metadata?.simulated ? 'SIMULATED DATA' : loading ? 'CONNECTING' : 'API UNAVAILABLE'}</div><h1>Good morning<span className="heading-period">.</span></h1><p>Here's what's happening in your trading workspace.</p></div>
      <div className="heading-actions"><Tag bordered={false}> <ShieldCheck size={12} /> Paper mode</Tag></div>
    </div>
    <div className="instrument-tabs">
      <Segmented className="instrument-segmented" options={[{ label: 'NIFTY 50', value: 'NIFTY 50' }, { label: 'BANK NIFTY', value: 'BANK NIFTY' }]} value={instrument} onChange={value => setInstrument(value as Instrument)} />
      <div className="instrument-tabs-right"><span className="market-status"><i /> {metadata ? 'Mock feed · Updated ' + new Date(metadata.generated_at).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST · ' + metadata.market_status : 'Waiting for API'}</span></div>
    </div>
    {error && <Alert className="api-alert" type="error" showIcon={false} message="Market API unavailable" description={error + " Dashboard values are not being refreshed."} action={<Button size="small" icon={<RefreshCw size={13} />} onClick={() => setRetryCount(value => value + 1)}>Retry</Button>} />}
    {loading && <div className="api-state api-loading" role="status"><Spin size="small" /> <span>Connecting to StrikeDesk API…</span></div>}
    <div className="metrics-grid">
      <MetricCard label="Virtual account balance" value={overview ? moneyFormat(overview.virtual_balance) : '—'} icon={Wallet} note="Backend paper-account seed" />
      <MetricCard label="Today's paper P&L" value={overview ? moneyFormat(overview.day_pnl) : '—'} icon={Gauge} note="No trades yet" change={overview ? '0.00%' : undefined} positive />
      <MetricCard label="Open positions" value={overview ? String(overview.open_positions) : '—'} icon={BriefcaseBusiness} note="Across all instruments" />
      <MetricCard label="Available margin" value={overview ? moneyFormat(overview.available_margin) : '—'} icon={ShieldCheck} note="Simulated margin" />
    </div>
    <div className="dashboard-grid">
      <section className="panel chart-panel">
        <div className="panel-header"><div><div className="panel-title">{instrument} <span className="subtle-pill">INDEX</span></div><div className="panel-subtitle">Price overview · Indicative sample data</div></div><Dropdown menu={{ items: [{ key: '1D', label: 'Today' }, { key: '1W', label: 'This week' }, { key: '1M', label: 'This month' }], onClick: ({ key }) => setRange(key) }}><Button className="range-select">{range} <ChevronDown size={13} /></Button></Dropdown></div>
        <div className="chart-price-row"><strong>{selectedQuote ? numberFormat.format(selectedQuote.last_price) : '—'}</strong>{selectedQuote && <span className={selectedQuote.change_percent >= 0 ? 'positive' : 'negative'}>{selectedQuote.change_percent >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {selectedQuote.change_percent > 0 ? '+' : ''}{selectedQuote.change_percent.toFixed(2)}% <small>sample change</small></span>}</div>
        <MiniChart />
        <div className="chart-legend"><span><i className="legend-line" /> {instrument} indicative price</span><span>Chart remains illustrative sample data</span></div>
      </section>
      <section className="panel watchlist-panel">
        <div className="panel-header"><div><div className="panel-title">Market watch</div><div className="panel-subtitle">Your selected indices</div></div><Button className="icon-button" type="text" icon={<MoreHorizontal size={18} />} aria-label="More market watch options" /></div>
        <Input prefix={<Search size={14} />} placeholder="Search instruments" value={query} onChange={e => setQuery(e.target.value)} className="watch-search" />
        <div className="watch-items">{loading ? <div className="watch-empty">Loading instruments…</div> : filteredWatchlist.length === 0 ? <div className="watch-empty">{error ? 'Market data is unavailable.' : 'No matching instruments.'}</div> : filteredWatchlist.map(item => <Button key={item.symbol} type="text" block className={instrument === item.symbol ? 'watch-item watch-selected' : 'watch-item'} onClick={() => setInstrument(item.symbol)}>
          <div><strong>{item.symbol}</strong><span>{item.name}</span></div><div className="watch-price"><strong>{numberFormat.format(item.last_price)}</strong><span className={item.change_percent >= 0 ? 'positive' : 'negative'}>{item.change_percent > 0 ? '+' : ''}{item.change_percent.toFixed(2)}%</span></div>
        </Button>)}</div>
        <div className="watchlist-foot"><span>3 instruments</span><span>Watchlist</span></div>
      </section>
    </div>
    <div className="lower-grid">
      <section className="panel positions-panel">
        <div className="panel-header"><div><div className="panel-title">Open paper positions</div><div className="panel-subtitle">Track your active simulated trades</div></div></div>
        <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={20} /></div><strong>No open positions yet</strong><span>Your simulated positions will appear here when paper trading is added.</span></div>
      </section>
      <section className="panel movers-panel">
        <div className="panel-header"><div><div className="panel-title">Options snapshot</div><div className="panel-subtitle">Illustrative chain near ATM</div></div></div>
        <div className="snapshot-stats"><div><span>Put-call ratio</span><strong>1.08</strong><small className="positive">Slight put build-up</small></div><div><span>Max pain</span><strong>24,800</strong><small>Illustrative strike</small></div></div>
        <div className="sentiment-track"><span style={{ width: '52%' }} /></div><div className="sentiment-labels"><span>CALL OI 48%</span><span>PUT OI 52%</span></div>
        <div className="table-note">Illustrative snapshot only · Not connected to live options data.</div>
      </section>
    </div>
    <div className="disclaimer"><Sparkles size={14} /><span>Demo environment: prices, chart points, option statistics and market movements are mock values. No live exchange data or real orders are connected.</span></div>
  </div>;
}
