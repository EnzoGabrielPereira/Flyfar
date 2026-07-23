import { useState, useMemo } from 'react';

/**
 * Custom hook to separate business logic and state from the Executive Dashboard view
 */
export function useDashboardData() {
  const [timeRange, setTimeRange] = useState('month');

  // Dashboard Summary Metrics
  const metrics = useMemo(() => [
    {
      id: 'spend',
      title: 'Total Travel Spend',
      value: '$142,850.00',
      subtitle: 'vs $128,400 last month',
      trend: '+11.2%',
      isPositive: true,
    },
    {
      id: 'trips',
      title: 'Active Trips',
      value: '18',
      subtitle: '4 pending approval',
      trend: '+4',
      isPositive: true,
    },
    {
      id: 'flights',
      title: 'Upcoming Flights',
      value: '32',
      subtitle: 'Next flight in 3 hours',
      trend: 'On Time',
      isPositive: true,
    },
    {
      id: 'approvals',
      title: 'Pending Approvals',
      value: '7',
      subtitle: 'Requires manager action',
      trend: 'Action Needed',
      isPositive: false,
    },
  ], [timeRange]);

  // Recent Trip Records
  const recentTrips = useMemo(() => [
    {
      id: 'TRIP-9042',
      traveler: 'Sophia Chen',
      role: 'VP of Product',
      destination: 'London, UK (LHR)',
      dates: 'Jul 24 - Jul 30, 2026',
      cost: '$4,280.00',
      status: 'Confirmed',
      variant: 'success',
    },
    {
      id: 'TRIP-9043',
      traveler: 'Marcus Vance',
      role: 'Lead Architect',
      destination: 'Tokyo, JP (HND)',
      dates: 'Aug 02 - Aug 10, 2026',
      cost: '$6,950.00',
      status: 'Pending',
      variant: 'warning',
    },
    {
      id: 'TRIP-9044',
      traveler: 'Elena Rostova',
      role: 'Senior Engineer',
      destination: 'San Francisco, US (SFO)',
      dates: 'Jul 28 - Aug 01, 2026',
      cost: '$2,140.00',
      status: 'In Progress',
      variant: 'primary',
    },
    {
      id: 'TRIP-9045',
      traveler: 'David Miller',
      role: 'Account Executive',
      destination: 'Berlin, DE (BER)',
      dates: 'Aug 15 - Aug 18, 2026',
      cost: '$1,850.00',
      status: 'Confirmed',
      variant: 'success',
    },
  ], []);

  // Quick Stats Breakdown
  const expenseCategories = useMemo(() => [
    { label: 'Flights & Airfare', percentage: '54%', amount: '$77,139.00', color: 'bg-primary' },
    { label: 'Hotels & Accommodation', percentage: '31%', amount: '$44,283.50', color: 'bg-emerald-500' },
    { label: 'Ground Transportation', percentage: '10%', amount: '$14,285.00', color: 'bg-amber-500' },
    { label: 'Meals & Incidentals', percentage: '5%', amount: '$7,142.50', color: 'bg-slate-400' },
  ], []);

  return {
    timeRange,
    setTimeRange,
    metrics,
    recentTrips,
    expenseCategories,
  };
}

export default useDashboardData;
