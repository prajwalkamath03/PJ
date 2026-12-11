import { Bell, ChevronDown, Menu } from 'lucide-react';
import { Tooltip } from 'antd';

type TopbarProps = { onMenuClick: () => void; notificationsOpen: boolean; onToggleNotifications: () => void; onDismissNotifications: () => void };

export default function Topbar({ onMenuClick, notificationsOpen, onToggleNotifications, onDismissNotifications }: TopbarProps) {
 return <>
  <header className="topbar">
   <div className="topbar-left"><button className="icon-button mobile-menu" onClick={onMenuClick} aria-label="Open navigation"><Menu size={19}/></button><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div></div>
   <div className="topbar-right"><Tooltip title="Notifications"><button className="icon-button notification-button" onClick={onToggleNotifications}><Bell size={18}/><i/></button></Tooltip><div className="user-menu"><span className="profile-avatar small">PK</span><ChevronDown size={14}/></div></div>
  </header>
  {notificationsOpen && <div className="notification-popover"><strong>You're all caught up</strong><span>Trade alerts and updates will appear here.</span><button onClick={onDismissNotifications}>Dismiss</button></div>}
 </>;
}
