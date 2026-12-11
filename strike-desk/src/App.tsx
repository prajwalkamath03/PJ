import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import OverviewPage from './pages/OverviewPage';

type Instrument = 'NIFTY 50' | 'BANK NIFTY';

export default function App() {
 const [instrument, setInstrument] = useState<Instrument>('NIFTY 50');
 const [mobileOpen, setMobileOpen] = useState(false);
 const [notificationsOpen, setNotificationsOpen] = useState(false);
 return <div className="app-shell">
  <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
  <main className="main-area">
   <Topbar onMenuClick={() => setMobileOpen(true)} notificationsOpen={notificationsOpen} onToggleNotifications={() => setNotificationsOpen(value => !value)} onDismissNotifications={() => setNotificationsOpen(false)} />
   <OverviewPage instrument={instrument} setInstrument={setInstrument} />
   <footer className="app-footer"><span>© 2026 StrikeDesk</span><span><i className="footer-status"/> Demo environment <span className="footer-separator">·</span> Mock data only</span></footer>
  </main>
 </div>;
}
