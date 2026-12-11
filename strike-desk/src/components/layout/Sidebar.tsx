import { ChartCandlestick, ChevronDown, LayoutDashboard, LogOut, X } from 'lucide-react';

export default function Sidebar({ mobileOpen, onClose, onLogout }: {
  mobileOpen: boolean; onClose: () => void; onLogout: () => void;
}) {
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
          <div className="nav-group">
            <div className="nav-heading">WORKSPACE</div>
            <button className="nav-item active" onClick={onClose}>
              <LayoutDashboard size={17} strokeWidth={1.8} /><span>Overview</span>
            </button>
          </div>
        </div>
        <div className="sidebar-bottom">
          <div className="profile-row"><div className="profile-avatar">PK</div><div className="profile-copy"><strong>Personal account</strong><span>Free workspace</span></div><button className="logout-button" onClick={onLogout} aria-label="Log out" title="Log out"><LogOut size={17} /></button></div>
        </div>
      </aside>
    </>
  );
}
