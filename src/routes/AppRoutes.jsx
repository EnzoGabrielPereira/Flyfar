import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import ExecutiveDashboard from '../pages/Dashboard/ExecutiveDashboard';
import MyTrips from '../pages/Trips/MyTrips';
import Itinerary from '../pages/Itinerary/Itinerary';
import Accommodation from '../pages/Accommodation/Accommodation';
import Transportation from '../pages/Transportation/Transportation';
import Expenses from '../pages/Expenses/Expenses';
import Documents from '../pages/Documents/Documents';
import Settings from '../pages/Settings/Settings';
import Login from '../pages/Auth/Login';

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<AppLayout />}>
          <Route index element={<ExecutiveDashboard />} />
          <Route path="trips" element={<MyTrips />} />
          <Route path="itinerary" element={<Itinerary />} />
          <Route path="accommodation" element={<Accommodation />} />
          <Route path="transportation" element={<Transportation />} />
          <Route path="expenses" element={<Expenses />} />
          <Route path="documents" element={<Documents />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
