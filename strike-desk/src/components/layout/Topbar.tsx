import { Bell, LogOut, Menu } from 'lucide-react';
import { Button, Dropdown, Tooltip } from 'antd';
import type { MenuProps } from 'antd';

type TopbarProps = { onMenuClick: () => void; notificationsOpen: boolean; onToggleNotifications: () => void; onDismissNotifications: () => void; onLogout: () => void };

export default function Topbar({ onMenuClick, notificationsOpen, onToggleNotifications, onDismissNotifications, onLogout }: TopbarProps) {
 const profileItems: MenuProps['items'] = [
  { key: 'account', label: <div className="profile-dropdown-heading"><strong>Personal account</strong><span>Free workspace</span></div>, disabled: true },
  { key: 'logout', icon: <LogOut size={15}/>, label: 'Log out', onClick: onLogout, danger: false },
 ];
 return <>
  <header className="topbar">
   <div className="topbar-left"><Button className="icon-button mobile-menu" type="text" icon={<Menu size={19}/>} onClick={onMenuClick} aria-label="Open navigation"/><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div></div>
   <div className="topbar-right"><Tooltip title="Notifications"><Button className="icon-button notification-button" type="text" icon={<><Bell size={18}/><i/></>} onClick={onToggleNotifications} aria-label="Notifications"/></Tooltip><Dropdown menu={{ items: profileItems }} trigger={['click']} placement="bottomRight"><Button className="profile-trigger" type="text" aria-label="Open profile menu"><span className="profile-avatar small">PK</span></Button></Dropdown></div>
  </header>
  {notificationsOpen && <div className="notification-popover"><strong>You're all caught up</strong><span>Trade alerts and updates will appear here.</span><Button type="link" size="small" onClick={onDismissNotifications}>Dismiss</Button></div>}
 </>;
}
