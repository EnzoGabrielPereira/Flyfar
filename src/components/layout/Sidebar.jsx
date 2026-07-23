import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Plane,
  Calendar,
  Hotel,
  Car,
  Receipt,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Zap,
} from 'lucide-react';

export function Sidebar({ isCollapsed, onToggle }) {
  const navigate = useNavigate();

  const navItems = [
    { title: 'Painel', path: '/', icon: <LayoutDashboard size={20} /> },
    { title: 'Viagens', path: '/trips', icon: <Plane size={20} /> },
    { title: 'Itinerário', path: '/itinerary', icon: <Calendar size={20} /> },
    { title: 'Hospedagem', path: '/accommodation', icon: <Hotel size={20} /> },
    { title: 'Transporte', path: '/transportation', icon: <Car size={20} /> },
    { title: 'Despesas', path: '/expenses', icon: <Receipt size={20} /> },
    { title: 'Documentos', path: '/documents', icon: <FileText size={20} /> },
    { title: 'Configurações', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className={`bg-sidebar flex flex-col h-screen sticky top-0 z-30 transition-all duration-200 ${isCollapsed ? 'w-[72px]' : 'w-64'}`}>
      {/* Brand */}
      <div className="px-4 py-5 flex items-center justify-between border-b border-slate-800">
        {!isCollapsed ? (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white leading-none">LookTall</h1>
              <span className="text-[10px] font-medium text-slate-400">Viagens Corporativas</span>
            </div>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center mx-auto">
            <Zap size={18} className="text-white" />
          </div>
        )}

        <button
          onClick={onToggle}
          className={`p-1 rounded text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors ${isCollapsed ? 'mx-auto mt-2' : ''}`}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `group flex items-center rounded-lg text-[13px] font-medium transition-all duration-150 ${
                isCollapsed ? 'justify-center px-2 py-2.5' : 'px-3 py-2.5'
              } ${
                isActive
                  ? 'bg-sidebar-active text-white shadow-soft'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-sidebar-hover'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute left-0 w-[3px] h-5 bg-brand rounded-r-full" />
                )}
                <span className="flex-shrink-0 relative">{item.icon}</span>
                {!isCollapsed && <span className="ml-3 truncate">{item.title}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-slate-800">
        {!isCollapsed && (
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-brand/20 text-brand flex items-center justify-center font-bold text-xs">
              SC
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-200 truncate">Sophia Chen</p>
              <p className="text-[10px] text-slate-500 truncate">sophia@looktall.com</p>
            </div>
          </div>
        )}

        <button
          onClick={() => navigate('/login')}
          className={`w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors ${isCollapsed ? 'justify-center' : ''}`}
        >
          <LogOut size={16} />
          {!isCollapsed && <span>Sair</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
