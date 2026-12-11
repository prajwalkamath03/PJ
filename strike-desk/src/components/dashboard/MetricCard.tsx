import { ArrowDownRight, ArrowUpRight, Activity } from 'lucide-react';

export default function MetricCard({ label, value, change, positive, icon: Icon, note }: {
  label: string; value: string; change?: string; positive?: boolean; icon: typeof Activity; note?: string;
}) {
  return <div className="metric-card">
    <div className="metric-top"><span>{label}</span><div className="metric-icon"><Icon size={16} /></div></div>
    <div className="metric-value">{value}</div>
    <div className="metric-foot">{change ? <span className={positive ? 'positive' : 'negative'}>{positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</span> : <span className="muted">Virtual account</span>}<span className="metric-note">{note}</span></div>
  </div>;
}
