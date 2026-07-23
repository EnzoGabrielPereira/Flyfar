import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import ExecutiveDashboard from '../pages/Dashboard/ExecutiveDashboard';

/**
 * Placeholder component for pages awaiting user expansion request
 */
function PagePlaceholder({ title }) {
  return (
    <div className="bg-white p-8 rounded-lg border border-border-subtle shadow-sm text-center space-y-3 my-8 max-w-xl mx-auto">
      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto font-bold text-lg">
        {title.charAt(0)}
      </div>
      <h3 className="text-lg font-bold text-text-main">{title} Page</h3>
      <p className="text-xs text-text-muted max-w-sm mx-auto">
        This section is ready for implementation. Request its development whenever you wish to proceed with this page!
      </p>
    </div>
  );
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<ExecutiveDashboard />} />
          <Route path="trips" element={<PagePlaceholder title="My Trips" />} />
          <Route path="itinerary" element={<PagePlaceholder title="Itinerary" />} />
          <Route path="accommodation" element={<PagePlaceholder title="Accommodation" />} />
          <Route path="transportation" element={<PagePlaceholder title="Transportation" />} />
          <Route path="expenses" element={<PagePlaceholder title="Expenses & Finance" />} />
          <Route path="documents" element={<PagePlaceholder title="Documents" />} />
          <Route path="settings" element={<PagePlaceholder title="Settings" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
