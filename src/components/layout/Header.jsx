import React from 'react';
import { Bell, Search, Plus, User } from 'lucide-react';
import Button from '../common/Button';

/**
 * Top Header bar for AppLayout
 * @param {Object} props
 * @param {string} [props.title] - Current page title
 * @param {string} [props.subtitle] - Current page subtitle
 */
export function Header({ title = "Executive Dashboard", subtitle = "Overview of corporate travel & logistics" }) {
  return (
    <header className="bg-white border-b border-border-subtle px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h2 className="text-xl font-bold text-text-main tracking-tight">{title}</h2>
        {subtitle && <p className="text-xs text-text-muted mt-0.5">{subtitle}</p>}
      </div>

      {/* Global Search & Actions */}
      <div className="flex items-center space-x-4">
        <div className="relative w-64 hidden sm:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search trips, flights, invoices..."
            className="w-full pl-9 pr-4 py-1.5 text-xs bg-surface-container border border-transparent rounded-md focus:border-primary focus:bg-white focus:outline-none transition-colors"
          />
        </div>

        <button className="relative p-2 text-text-muted hover:text-text-main hover:bg-surface-container rounded-full transition-colors">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full ring-2 ring-white"></span>
        </button>

        <Button variant="primary" icon={<Plus size={16} />} title="New Trip Request" className="hidden sm:inline-flex text-xs px-3 py-1.5" />
      </div>
    </header>
  );
}

export default Header;
