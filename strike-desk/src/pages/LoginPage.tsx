import { Activity, ArrowRight, ChartCandlestick, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { Button, Form, Input } from 'antd';

type LoginPageProps = { onContinue: () => void };

export default function LoginPage({ onContinue }: LoginPageProps) {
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
          <Form className="login-form" layout="vertical" requiredMark={false} onFinish={onContinue}>
            <Form.Item label="Email address" name="email" rules={[{ required: true, message: 'Enter your email address.' }, { type: 'email', message: 'Enter a valid email address.' }]}>
              <Input size="large" prefix={<Mail size={17} />} autoComplete="username" placeholder="you@example.com" />
            </Form.Item>
            <div className="login-password-label"><label htmlFor="login-password">Password</label><span>Demo access</span></div>
            <Form.Item name="password" rules={[{ required: true, message: 'Enter a password to continue.' }]}>
              <Input.Password id="login-password" size="large" prefix={<LockKeyhole size={17} />} autoComplete="current-password" placeholder="Enter any password" iconRender={visible => visible ? <EyeOff size={17} /> : <Eye size={17} />} />
            </Form.Item>
            <Button className="login-submit" type="primary" htmlType="submit" block size="large">Continue to workspace <ArrowRight size={17} /></Button>
          </Form>
          <div className="login-demo-note"><ShieldCheck size={16} /><span><strong>Demo sign-in</strong> — any valid email and non-empty password will open the local demo workspace. No credentials are sent or verified.</span></div>
          <div className="login-footer"><span>© 2026 StrikeDesk</span><span>Paper trading environment</span></div>
        </div>
      </section>
    </main>
  );
}
