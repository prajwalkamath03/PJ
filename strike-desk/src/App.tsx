import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import OverviewPage from './pages/OverviewPage';
import LoginPage from './pages/LoginPage';

type Instrument = 'NIFTY 50' | 'BANK NIFTY';

export default function App() {
 const [signedIn, setSignedIn] = useState(false);
 const [instrument, setInstrument] = useState<Instrument>('NIFTY 50');
 const [mobileOpen, setMobileOpen] = useState(false);
 const [notificationsOpen, setNotificationsOpen] = useState(false);

 if (!signedIn) return <LoginPage onContinue={() => setSignedIn(true)} />;

 return <div className="app-shell">
  <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} onLogout={() => { setSignedIn(false); setMobileOpen(false); setNotificationsOpen(false); }} />
  <main className="main-area">
   <Topbar onMenuClick={() => setMobileOpen(true)} notificationsOpen={notificationsOpen} onToggleNotifications={() => setNotificationsOpen(value => !value)} onDismissNotifications={() => setNotificationsOpen(false)} />
   <OverviewPage instrument={instrument} setInstrument={setInstrument} />
   <footer className="app-footer"><span>© 2026 StrikeDesk</span><span><i className="footer-status"/> Demo environment <span className="footer-separator">·</span> Mock data only</span></footer>
  </main>
 </div>;
}
