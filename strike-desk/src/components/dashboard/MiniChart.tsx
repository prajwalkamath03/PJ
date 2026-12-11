export default function MiniChart() {
  const points = '0,92 18,84 34,88 51,65 68,72 85,55 102,61 119,42 136,48 153,34 170,46 187,28 204,37 221,19 238,31 255,14 272,25 289,8 306,16 324,5';
  return (
    <div className="chart-wrap">
      <div className="chart-y-labels"><span>25,000</span><span>24,900</span><span>24,800</span><span>24,700</span></div>
      <svg className="market-chart" viewBox="0 0 324 112" preserveAspectRatio="none" role="img" aria-label="Illustrative NIFTY intraday chart">
        <defs>
          <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#EC4899" stopOpacity=".24" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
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
