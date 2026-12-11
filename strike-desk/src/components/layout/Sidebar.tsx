import { ChartCandlestick, ChevronDown, LayoutDashboard, X } from 'lucide-react';
import { Button } from 'antd';

export default function Sidebar({ mobileOpen, onClose }: {
  mobileOpen: boolean; onClose: () => void;
}) {
  return (
    <>
      {mobileOpen && <Button className="mobile-scrim" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><ChartCandlestick size={20} /></div>
          <div><div className="brand-name">strike<span>desk</span></div><div className="brand-caption">TRADING WORKSPACE</div></div>
          <Button className="icon-button mobile-close" type="text" icon={<X size={18} />} onClick={onClose} aria-label="Close menu" />
        </div>
        <Button className="workspace-switch" block>
          <div className="workspace-avatar">P</div>
          <div className="workspace-copy"><strong>Personal workspace</strong><span>Paper account</span></div>
          <ChevronDown size={15} />
        </Button>
        <div className="nav-area">
          <div className="nav-group">
            <div className="nav-heading">WORKSPACE</div>
            <Button className="nav-item active" type="text" block onClick={onClose}>
              <LayoutDashboard size={17} strokeWidth={1.8} /><span>Overview</span>
            </Button>
          </div>
        </div>
        <div className="sidebar-bottom">
          <div className="profile-row"><div className="profile-avatar">PK</div><div className="profile-copy"><strong>Personal account</strong><span>Free workspace</span></div></div>
        </div>
      </aside>
    </>
  );
}
