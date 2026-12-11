import { useState, type FormEvent } from 'react';
import { Activity, ArrowRight, ChartCandlestick, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';

type LoginPageProps = { onContinue: () => void };

export default function LoginPage({ onContinue }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onContinue();
  }

  return (
    <main className="login-screen">
      <section className="login-showcase">
        <div className="login-brand">
          <div className="brand-mark"><ChartCandlestick size={21} /></div>
          <span className="brand-name">strike<span>desk</span></span>
        </div>
        <div className="showcase-copy">
          <div className="login-kicker"><Activity size={14} /> YOUR MARKET. YOUR EDGE.</div>
          <h1>Trade with<br /><span>clarity.</span></h1>
          <p>A focused workspace for market analysis, options insights and disciplined paper trading.</p>
        </div>
        <div className="showcase-chart" aria-hidden="true">
          <div className="chart-grid-lines"><i /><i /><i /><i /></div>
          <svg viewBox="0 0 560 170" preserveAspectRatio="none">
            <polyline points="0,139 42,124 78,132 116,94 154,108 192,79 230,92 268,57 306,70 344,43 382,58 420,27 458,42 500,13 560,24" fill="none" stroke="#EC4899" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="500" cy="13" r="5" fill="#EC4899" />
          </svg>
          <div className="chart-caption"><span>MARKET MOMENTUM</span><span>SIMULATED VIEW</span></div>
        </div>
        <div className="showcase-foot"><ShieldCheck size={15} /> Built for thoughtful, risk-aware trading.</div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="login-mobile-brand"><div className="brand-mark"><ChartCandlestick size={20} /></div><span className="brand-name">strike<span>desk</span></span></div>
          <div className="login-heading">
            <span className="login-overline">WELCOME BACK</span>
            <h2>Sign in to StrikeDesk</h2>
            <p>Enter your details to open your trading workspace.</p>
          </div>
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <div className="login-input-wrap"><Mail size={17} /><input id="login-email" type="email" autoComplete="username" placeholder="you@example.com" value={email} onChange={event => setEmail(event.target.value)} required /></div>
            <div className="login-password-label"><label htmlFor="login-password">Password</label><span>Demo access</span></div>
            <div className="login-input-wrap"><LockKeyhole size={17} /><input id="login-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter any password" value={password} onChange={event => setPassword(event.target.value)} required /><button className="password-toggle" type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
            <button className="login-submit" type="submit">Continue to workspace <ArrowRight size={17} /></button>
          </form>
          <div className="login-demo-note"><ShieldCheck size={16} /><span><strong>Demo sign-in</strong> — any valid email and non-empty password will open the local demo workspace. No credentials are sent or verified.</span></div>
          <div className="login-footer"><span>© 2026 StrikeDesk</span><span>Paper trading environment</span></div>
        </div>
      </section>
    </main>
  );
}
