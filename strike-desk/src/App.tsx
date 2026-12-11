import { useEffect, useMemo, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BookOpen, BriefcaseBusiness,
  ChartCandlestick, ChevronDown, CircleHelp, Command, Gauge, LayoutDashboard,
  ListFilter, Menu, MoreHorizontal, Plus, Search, Settings2, ShieldCheck,
  SlidersHorizontal, Sparkles, Target, Wallet, X, RefreshCw,
} from 'lucide-react';
import { Button, Dropdown, Input, Tag, Tooltip } from 'antd';
import type { MenuProps } from 'antd';
import { fetchMarketOverview } from './services/api';
import type { ApiMetadata, MarketOverview } from './types/market';

type PageKey = 'Overview' | 'Options chain' | 'Strategy builder' | 'Futures' | 'Paper trading' | 'Portfolio' | 'Journal';
type Instrument = 'NIFTY 50' | 'BANK NIFTY';

const navigation: { label: PageKey; icon: typeof LayoutDashboard; group: string }[] = [
  { label: 'Overview', icon: LayoutDashboard, group: 'WORKSPACE' },
  { label: 'Options chain', icon: ChartCandlestick, group: 'ANALYSIS' },
  { label: 'Strategy builder', icon: SlidersHorizontal, group: 'ANALYSIS' },
  { label: 'Futures', icon: Activity, group: 'ANALYSIS' },
  { label: 'Paper trading', icon: BriefcaseBusiness, group: 'TRADING' },
  { label: 'Portfolio', icon: Wallet, group: 'TRADING' },
  { label: 'Journal', icon: BookOpen, group: 'TRADING' },
];

const optionRows = [
  { callOi: '1.24 Cr', callLtp: '182.40', strike: '24,700', putLtp: '64.25', putOi: '82.4 L', signal: 'ATM - 112' },
  { callOi: '98.2 L', callLtp: '139.65', strike: '24,750', putLtp: '82.10', putOi: '1.08 Cr', signal: 'ATM - 62' },
  { callOi: '76.5 L', callLtp: '104.20', strike: '24,800', putLtp: '105.80', putOi: '1.42 Cr', signal: 'ATM - 12' },
  { callOi: '1.12 Cr', callLtp: '75.30', strike: '24,850', putLtp: '134.50', putOi: '91.7 L', signal: 'ATM + 38' },
  { callOi: '1.48 Cr', callLtp: '52.15', strike: '24,900', putLtp: '169.25', putOi: '68.2 L', signal: 'ATM + 88' },
];

function MiniChart() {
  const points = '0,92 18,84 34,88 51,65 68,72 85,55 102,61 119,42 136,48 153,34 170,46 187,28 204,37 221,19 238,31 255,14 272,25 289,8 306,16 324,5';
  return (
    <div className="chart-wrap">
      <div className="chart-y-labels"><span>25,000</span><span>24,900</span><span>24,800</span><span>24,700</span></div>
      <svg className="market-chart" viewBox="0 0 324 112" preserveAspectRatio="none" role="img" aria-label="Illustrative NIFTY intraday chart">
        <defs>
          <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6c8cff" stopOpacity=".24" />
            <stop offset="100%" stopColor="#6c8cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[12, 38, 64, 90].map(y => <line key={y} x1="0" y1={y} x2="324" y2={y} stroke="#334155" strokeDasharray="3 5" />)}
        <polygon points={`0,112 ${points} 324,112`} fill="url(#chartFill)" />
        <polyline points={points} fill="none" stroke="#EC4899" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        <circle cx="324" cy="5" r="3.5" fill="#EC4899" />
      </svg>
      <div className="chart-times"><span>09:15</span><span>10:30</span><span>12:00</span><span>13:30</span><span>15:30</span></div>
    </div>
  );
}

function Sidebar({ active, onNavigate, mobileOpen, onClose }: {
  active: PageKey; onNavigate: (page: PageKey) => void; mobileOpen: boolean; onClose: () => void;
}) {
  const groups = ['WORKSPACE', 'ANALYSIS', 'TRADING'];
  return (
    <>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><ChartCandlestick size={20} /></div>
          <div><div className="brand-name">strike<span>desk</span></div><div className="brand-caption">TRADING WORKSPACE</div></div>
          <button className="icon-button mobile-close" onClick={onClose} aria-label="Close menu"><X size={18} /></button>
        </div>
        <button className="workspace-switch">
          <div className="workspace-avatar">P</div>
          <div className="workspace-copy"><strong>Personal workspace</strong><span>Paper account</span></div>
          <ChevronDown size={15} />
        </button>
        <div className="nav-area">
          {groups.map(group => (
            <div className="nav-group" key={group}>
              <div className="nav-heading">{group}</div>
              {navigation.filter(item => item.group === group).map(item => {
                const Icon = item.icon;
                return <button key={item.label} className={`nav-item ${active === item.label ? 'active' : ''}`} onClick={() => { onNavigate(item.label); onClose(); }}>
                  <Icon size={17} strokeWidth={1.8} /><span>{item.label}</span>
                  {item.label === 'Paper trading' && <span className="nav-dot" />}
                </button>;
              })}
            </div>
          ))}
        </div>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={16} /></div><div><strong>Need a hand?</strong><span>Explore the quick guide</span></div></div>
          <button className="nav-item"><Settings2 size={17} /><span>Settings</span></button>
          <div className="profile-row"><div className="profile-avatar">PK</div><div className="profile-copy"><strong>Personal account</strong><span>Free workspace</span></div><MoreHorizontal size={18} /></div>
        </div>
      </aside>
    </>
  );
}

function MetricCard({ label, value, change, positive, icon: Icon, note }: {
  label: string; value: string; change?: string; positive?: boolean; icon: typeof Activity; note?: string;
}) {
  return <div className="metric-card">
    <div className="metric-top"><span>{label}</span><div className="metric-icon"><Icon size={16} /></div></div>
    <div className="metric-value">{value}</div>
    <div className="metric-foot">{change ? <span className={positive ? 'positive' : 'negative'}>{positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</span> : <span className="muted">Virtual account</span>}<span className="metric-note">{note}</span></div>
  </div>;
}

function Dashboard({ instrument, setInstrument, onNavigate }: {
  instrument: Instrument; setInstrument: (value: Instrument) => void; onNavigate: (page: PageKey) => void;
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
      <div className="heading-actions"><Tag bordered={false} color="green"> <ShieldCheck size={12} /> Paper mode</Tag><Button icon={<Plus size={15} />} onClick={() => onNavigate('Paper trading')}>New paper trade</Button></div>
    </div>
    <div className="instrument-tabs">
      {(['NIFTY 50', 'BANK NIFTY'] as Instrument[]).map(item => <button key={item} onClick={() => setInstrument(item)} className={instrument === item ? 'selected' : ''}>{item}<span>{item === 'NIFTY 50' ? 'NSE' : 'NSE'}</span></button>)}
      <div className="instrument-tabs-right"><span className="market-status"><i /> {metadata ? 'Mock feed · Updated ' + new Date(metadata.generated_at).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST · ' + metadata.market_status : 'Waiting for API'}</span></div>
    </div>
    {error && <div className="api-state api-error" role="alert"><div><strong>Market API unavailable</strong><span>{error} Dashboard values are not being refreshed.</span></div><Button size="small" icon={<RefreshCw size={13} />} onClick={() => setRetryCount(value => value + 1)}>Retry</Button></div>}
    {loading && <div className="api-state api-loading" role="status">Connecting to StrikeDesk API…</div>}
    <div className="metrics-grid">
      <MetricCard label="Virtual account balance" value={overview ? moneyFormat(overview.virtual_balance) : '—'} icon={Wallet} note="Backend paper-account seed" />
      <MetricCard label="Today's paper P&L" value={overview ? moneyFormat(overview.day_pnl) : '—'} icon={Gauge} note="No trades yet" change={overview ? '0.00%' : undefined} positive />
      <MetricCard label="Open positions" value={overview ? String(overview.open_positions) : '—'} icon={BriefcaseBusiness} note="Across all instruments" />
      <MetricCard label="Available margin" value={overview ? moneyFormat(overview.available_margin) : '—'} icon={ShieldCheck} note="Simulated margin" />
    </div>
    <div className="dashboard-grid">
      <section className="panel chart-panel">
        <div className="panel-header"><div><div className="panel-title">{instrument} <span className="subtle-pill">INDEX</span></div><div className="panel-subtitle">Price overview · Indicative sample data</div></div><Dropdown menu={{ items: [{ key: '1D', label: 'Today' }, { key: '1W', label: 'This week' }, { key: '1M', label: 'This month' }], onClick: ({ key }) => setRange(key) }}><button className="range-select">{range} <ChevronDown size={13} /></button></Dropdown></div>
        <div className="chart-price-row"><strong>{selectedQuote ? numberFormat.format(selectedQuote.last_price) : '—'}</strong>{selectedQuote && <span className={selectedQuote.change_percent >= 0 ? 'positive' : 'negative'}>{selectedQuote.change_percent >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {selectedQuote.change_percent > 0 ? '+' : ''}{selectedQuote.change_percent.toFixed(2)}% <small>sample change</small></span>}</div>
        <MiniChart />
        <div className="chart-legend"><span><i className="legend-line" /> {instrument} indicative price</span><span>Chart remains illustrative sample data</span></div>
      </section>
      <section className="panel watchlist-panel">
        <div className="panel-header"><div><div className="panel-title">Market watch</div><div className="panel-subtitle">Your selected indices</div></div><button className="icon-button"><MoreHorizontal size={18} /></button></div>
        <Input prefix={<Search size={14} />} placeholder="Search instruments" value={query} onChange={e => setQuery(e.target.value)} className="watch-search" />
        <div className="watch-items">{loading ? <div className="watch-empty">Loading instruments…</div> : filteredWatchlist.length === 0 ? <div className="watch-empty">{error ? 'Market data is unavailable.' : 'No matching instruments.'}</div> : filteredWatchlist.map(item => <button key={item.symbol} className={`watch-item ${instrument === item.symbol ? 'watch-selected' : ''}`} onClick={() => setInstrument(item.symbol)}>
          <div><strong>{item.symbol}</strong><span>{item.name}</span></div><div className="watch-price"><strong>{numberFormat.format(item.last_price)}</strong><span className={item.change_percent >= 0 ? 'positive' : 'negative'}>{item.change_percent > 0 ? '+' : ''}{item.change_percent.toFixed(2)}%</span></div>
        </button>)}</div>
        <div className="watchlist-foot"><span>3 instruments</span><button onClick={() => onNavigate('Options chain')}>View option chain <ArrowUpRight size={13} /></button></div>
      </section>
    </div>
    <div className="lower-grid">
      <section className="panel positions-panel">
        <div className="panel-header"><div><div className="panel-title">Open paper positions</div><div className="panel-subtitle">Track your active simulated trades</div></div><Button type="link" onClick={() => onNavigate('Portfolio')}>View portfolio <ArrowUpRight size={13} /></Button></div>
        <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness size={20} /></div><strong>No open positions yet</strong><span>Your paper trades will appear here once you place an order.</span><Button type="primary" onClick={() => onNavigate('Paper trading')}>Place a paper trade <ArrowUpRight size={14} /></Button></div>
      </section>
      <section className="panel movers-panel">
        <div className="panel-header"><div><div className="panel-title">Options snapshot</div><div className="panel-subtitle">Illustrative chain near ATM</div></div><button className="icon-button" onClick={() => onNavigate('Options chain')}><ArrowUpRight size={17} /></button></div>
        <div className="snapshot-stats"><div><span>Put-call ratio</span><strong>1.08</strong><small className="positive">Slight put build-up</small></div><div><span>Max pain</span><strong>24,800</strong><small>Illustrative strike</small></div></div>
        <div className="sentiment-track"><span style={{ width: '52%' }} /></div><div className="sentiment-labels"><span>CALL OI 48%</span><span>PUT OI 52%</span></div>
        <button className="text-action" onClick={() => onNavigate('Options chain')}>Explore options chain <ArrowUpRight size={13} /></button>
      </section>
    </div>
    <div className="disclaimer"><Sparkles size={14} /><span>Demo environment: prices, chart points, option statistics and market movements are mock values. No live exchange data or real orders are connected.</span></div>
  </div>;
}

function OptionsPage({ instrument }: { instrument: Instrument }) {
  const [expiry, setExpiry] = useState('26 DEC 2026');
  const [filter, setFilter] = useState('All strikes');
  const atmStrike = Math.round((instrument === 'NIFTY 50' ? 24812 : 52439) / 50) * 50;
  const chainRows = optionRows.map((row, index) => ({ ...row, strike: (atmStrike + (index - 2) * 50).toLocaleString('en-IN') }));
  return <div className="page-content">
    <div className="page-heading"><div><div className="eyebrow">ANALYSIS / OPTIONS</div><h1>Options chain<span className="heading-period">.</span></h1><p>Inspect calls, puts, open interest and implied volatility.</p></div><Tag color="gold" bordered={false}>Mock chain data</Tag></div>
    <div className="toolbar-panel"><div className="toolbar-instrument"><strong>{instrument}</strong><span>NSE · Index options</span></div><div className="toolbar-controls"><label>Expiry</label><Dropdown menu={{ items: ['26 DEC 2026','02 JAN 2027','09 JAN 2027'].map(v => ({ key: v, label: v })), onClick: ({ key }) => setExpiry(key) }}><button className="range-select">{expiry}<ChevronDown size={13}/></button></Dropdown><label>View</label><Dropdown menu={{ items: ['All strikes','ATM ± 5','ATM ± 10'].map(v => ({ key: v, label: v })), onClick: ({ key }) => setFilter(key) }}><button className="range-select">{filter}<ChevronDown size={13}/></button></Dropdown></div></div>
    <div className="metrics-grid compact-metrics"><MetricCard label="Underlying value" value={instrument === 'NIFTY 50' ? '24,812.35' : '52,438.70'} icon={Activity} note="Illustrative" /><MetricCard label="PCR (OI)" value="1.08" icon={Gauge} note="Put / call OI" /><MetricCard label="Max pain" value="24,800" icon={Target} note="Sample estimate" /><MetricCard label="ATM IV" value="14.6%" icon={Sparkles} note="Illustrative volatility" /></div>
    <section className="panel option-panel"><div className="panel-header"><div><div className="panel-title">Option chain <span className="subtle-pill">{expiry}</span></div><div className="panel-subtitle">Calls on the left · Puts on the right</div></div><Button icon={<ListFilter size={15}/>}>Columns</Button></div>
      <div className="table-scroll"><table className="option-table"><thead><tr><th colSpan={2} className="call-head">CALLS</th><th rowSpan={2}>STRIKE</th><th colSpan={2} className="put-head">PUTS</th><th rowSpan={2}>DISTANCE</th></tr><tr><th>OPEN INTEREST</th><th>LTP</th><th>LTP</th><th>OPEN INTEREST</th></tr></thead><tbody>{chainRows.filter(row => filter === 'All strikes' || Math.abs(Number(row.strike.replace(/,/g,'')) - atmStrike) <= (filter === 'ATM ± 5' ? 250 : 500)).map((row, index) => <tr key={row.strike} className={index === 2 ? 'atm-row' : ''}><td>{row.callOi}</td><td className="negative">{row.callLtp}</td><td><strong>{row.strike}</strong>{index === 2 && <span className="atm-label">ATM</span>}</td><td className="positive">{row.putLtp}</td><td>{row.putOi}</td><td className="muted-cell">{row.signal}</td></tr>)}</tbody></table></div>
      <div className="table-note">All figures are fictional demonstration values. Contract specifications and live Greeks are not connected.</div>
    </section>
  </div>;
}

function PlaceholderPage({ page, onNavigate }: { page: PageKey; onNavigate: (page: PageKey) => void }) {
  const descriptions: Record<PageKey, string> = {
    'Overview': '', 'Options chain': '', 'Strategy builder': 'Build multi-leg options positions and inspect their theoretical payoff and breakeven levels.',
    'Futures': 'Review futures contracts, basis, open interest and rollover information.',
    'Paper trading': 'Practise order placement using your ₹1,00,000 virtual account. No real funds are used.',
    'Portfolio': 'Monitor simulated positions, available margin and realised or unrealised P&L.',
    'Journal': 'Record trade ideas, execution notes and lessons from every simulated trade.',
  };
  const icons: Record<PageKey, typeof Activity> = { 'Overview': LayoutDashboard, 'Options chain': ChartCandlestick, 'Strategy builder': SlidersHorizontal, 'Futures': Activity, 'Paper trading': BriefcaseBusiness, 'Portfolio': Wallet, 'Journal': BookOpen };
  const Icon = icons[page];
  return <div className="page-content"><div className="page-heading"><div><div className="eyebrow">STRIKEDESK / {page.toUpperCase()}</div><h1>{page}<span className="heading-period">.</span></h1><p>{descriptions[page]}</p></div><Tag bordered={false} color="blue">Phase 1 workspace</Tag></div>
    <section className="panel coming-soon"><div className="coming-icon"><Icon size={26}/></div><h2>{page} workspace is ready for the next phase</h2><p>The navigation and page foundation are in place. We'll implement the working {page.toLowerCase()} tools in the next build phase.</p><Button type="primary" onClick={() => onNavigate('Overview')}>Back to overview</Button></section>
  </div>;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageKey>('Overview');
  const [instrument, setInstrument] = useState<Instrument>('NIFTY 50');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const menuItems: MenuProps['items'] = [
    { key: 'profile', label: 'Personal workspace' },
    { key: 'settings', label: 'Preferences' },
    { type: 'divider' },
    { key: 'help', label: 'Help centre' },
  ];
  const title = useMemo(() => activePage === 'Overview' ? 'Overview' : activePage, [activePage]);
  return <div className="app-shell">
    <Sidebar active={activePage} onNavigate={setActivePage} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    <main className="main-area">
      <header className="topbar">
        <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={19}/></button><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{title}</strong></div></div>
        <div className="topbar-right"><div className="keyboard-hint"><Command size={12}/> K</div><Input className="global-search" prefix={<Search size={14}/>} placeholder="Search anything..." /><div className="topbar-divider"/><Tooltip title="Notifications"><button className="icon-button notification-button" onClick={() => setNotificationsOpen(!notificationsOpen)}><Bell size={18}/><i/></button></Tooltip><Dropdown menu={{ items: menuItems }} trigger={['click']}><button className="user-menu"><span className="profile-avatar small">PK</span><ChevronDown size={14}/></button></Dropdown></div>
      </header>
      {notificationsOpen && <div className="notification-popover"><strong>You're all caught up</strong><span>Trade alerts and updates will appear here.</span><button onClick={() => setNotificationsOpen(false)}>Dismiss</button></div>}
      {activePage === 'Overview' ? <Dashboard instrument={instrument} setInstrument={setInstrument} onNavigate={setActivePage}/> : activePage === 'Options chain' ? <OptionsPage instrument={instrument}/> : <PlaceholderPage page={activePage} onNavigate={setActivePage}/>}
      <footer className="app-footer"><span>© 2026 StrikeDesk</span><span><i className="footer-status"/> Demo environment <span className="footer-separator">·</span> Mock data only</span></footer>
    </main>
  </div>;
}