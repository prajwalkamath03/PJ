import { useState } from 'react';
import { Bell, LogOut, Menu } from 'lucide-react';
import { Tooltip } from 'antd';

type TopbarProps = { onMenuClick: () => void; notificationsOpen: boolean; onToggleNotifications: () => void; onDismissNotifications: () => void; onLogout: () => void };

export default function Topbar({ onMenuClick, notificationsOpen, onToggleNotifications, onDismissNotifications, onLogout }: TopbarProps) {
 const [profileMenuOpen, setProfileMenuOpen] = useState(false);
 return <>
  <header className="topbar">
   <div className="topbar-left"><button className="icon-button mobile-menu" onClick={onMenuClick} aria-label="Open navigation"><Menu size={19}/></button><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div></div>
   <div className="topbar-right"><Tooltip title="Notifications"><button className="icon-button notification-button" onClick={onToggleNotifications}><Bell size={18}/><i/></button></Tooltip><div className="user-menu"><button className="profile-trigger" type="button" aria-label="Open profile menu" aria-expanded={profileMenuOpen} onClick={() => setProfileMenuOpen(open => !open)}><span className="profile-avatar small">PK</span></button>{profileMenuOpen && <div className="profile-dropdown"><div className="profile-dropdown-heading"><strong>Personal account</strong><span>Free workspace</span></div><button className="profile-dropdown-logout" type="button" onClick={onLogout}><LogOut size={15}/><span>Log out</span></button></div>}</div></div>
  </header>
  {notificationsOpen && <div className="notification-popover"><strong>You're all caught up</strong><span>Trade alerts and updates will appear here.</span><button onClick={onDismissNotifications}>Dismiss</button></div>}
 </>;
}
