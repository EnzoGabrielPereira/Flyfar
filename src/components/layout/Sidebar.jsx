import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Plane,
  Calendar,
  Hotel,
  Car,
  Receipt,
  FileText,
  Settings,
  Shield,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

/**
 * Sidebar component with LookTall brand styling
 */
export function Sidebar({ title = "LookTall", subtitle = "Travel Management", isCollapsed, onToggle }) {
  const navItems = [
    { title: 'Executive Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { title: 'My Trips', path: '/trips', icon: <Plane size={20} /> },
    { title: 'Itinerary', path: '/itinerary', icon: <Calendar size={20} /> },
    { title: 'Accommodation', path: '/accommodation', icon: <Hotel size={20} /> },
    { title: 'Transportation', path: '/transportation', icon: <Car size={20} /> },
    { title: 'Expenses & Finance', path: '/expenses', icon: <Receipt size={20} /> },
    { title: 'Documents', path: '/documents', icon: <FileText size={20} /> },
    { title: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className={`bg-white border-r border-border-subtle flex flex-col transition-all duration-300 h-screen sticky top-0 z-20 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      {/* Brand Header */}
      <div className="p-4 border-b border-border-subtle flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg shadow-sm">
              L
            </div>
            <div>
              <h1 className="text-base font-bold text-text-main leading-none">{title}</h1>
              <span className="text-xs text-text-muted">{subtitle}</span>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg mx-auto shadow-sm">
            L
          </div>
        )}

        <button
          onClick={onToggle}
          className="p-1.5 rounded-md hover:bg-surface-container text-text-muted transition-colors"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary/10 text-primary font-semibold border-l-4 border-primary pl-2'
                  : 'text-text-muted hover:bg-surface-container hover:text-text-main'
              }`
            }
          >
            <span className="flex-shrink-0">{item.icon}</span>
            {!isCollapsed && <span className="ml-3 truncate">{item.title}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer Profile Status */}
      {!isCollapsed && (
        <div className="p-4 border-t border-border-subtle bg-surface-container/50 flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-text-main truncate">Admin User</p>
            <p className="text-[10px] text-text-muted truncate">admin@looktall.com</p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
