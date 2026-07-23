import React, { useState, useEffect } from 'react';
import { Bell, Search, Plus, Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { notificationsAPI } from '../../services/api';
import Button from '../common/Button';

export function Header() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    notificationsAPI.getAll().then((data) => {
      if (data) setNotifications(data);
    });
  }, []);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate('/trips');
  };

  const markAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, unread: false }));
    setNotifications(updated);
    updated.forEach((n) => notificationsAPI.update(n.id, { unread: false }));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter((n) => n.id !== id));
    notificationsAPI.delete(id);
  };

  return (
    <header className="bg-white border-b border-slate-200/60 px-6 py-3 flex items-center justify-between sticky top-0 z-20">
      <div />

      <div className="flex items-center gap-3">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="relative w-60 hidden sm:block">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar..."
            className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:border-brand focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand/20 transition-all"
          />
        </form>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand rounded-full ring-2 ring-white" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-modal border border-slate-200/60 p-4 z-50 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="font-bold text-slate-900">Notificações</span>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-brand text-[11px] font-semibold hover:underline flex items-center gap-1">
                    <Check size={12} /> Marcar lidas
                  </button>
                )}
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="text-center text-slate-400 py-4">Nenhuma notificação</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-2.5 rounded-lg flex justify-between items-start gap-2 ${
                        n.unread ? 'bg-brand-50 border border-brand-100' : 'bg-slate-50 border border-slate-100'
                      }`}
                    >
                      <div>
                        <p className={`leading-snug ${n.unread ? 'text-slate-800 font-semibold' : 'text-slate-600'}`}>{n.text}</p>
                        <span className="text-[10px] text-slate-400 mt-0.5 block">{n.time}</span>
                      </div>
                      <button onClick={() => deleteNotification(n.id)} className="text-slate-400 hover:text-red-500 p-0.5 flex-shrink-0">
                        <X size={14} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <Button
          variant="primary"
          icon={<Plus size={15} />}
          title="Nova Viagem"
          onClick={() => navigate('/trips')}
          className="hidden sm:inline-flex text-xs px-3 py-1.5"
        />
      </div>
    </header>
  );
}

export default Header;
