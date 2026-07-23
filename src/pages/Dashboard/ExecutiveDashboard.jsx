import React from 'react';
import {
  DollarSign,
  Briefcase,
  PlaneTakeoff,
  Clock,
  ArrowUpRight,
  TrendingUp,
  Download,
  Filter,
  Plus
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import StatCard from '../../components/common/StatCard';
import useDashboardData from '../../hooks/useDashboardData';

/**
 * Executive Dashboard - Primary Page (Phase 1)
 */
export function ExecutiveDashboard() {
  const {
    timeRange,
    setTimeRange,
    metrics,
    recentTrips,
    expenseCategories,
  } = useDashboardData();

  const getMetricIcon = (id) => {
    switch (id) {
      case 'spend': return <DollarSign size={20} />;
      case 'trips': return <Briefcase size={20} />;
      case 'flights': return <PlaneTakeoff size={20} />;
      case 'approvals': return <Clock size={20} />;
      default: return <TrendingUp size={20} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-lg border border-border-subtle shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-text-main">Executive Overview</h1>
          <p className="text-xs text-text-muted mt-0.5">Real-time travel budget, active itineraries, and compliance metrics.</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="inline-flex rounded-md shadow-sm border border-border bg-surface-container p-0.5 text-xs">
            {['week', 'month', 'quarter', 'year'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-sm capitalize font-medium transition-all ${
                  timeRange === range
                    ? 'bg-white text-primary shadow-xs font-semibold'
                    : 'text-text-muted hover:text-text-main'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <Button variant="outline" icon={<Download size={14} />} title="Export Report" className="text-xs py-1.5" />
        </div>
      </div>

      {/* Hero Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((metric) => (
          <StatCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            subtitle={metric.subtitle}
            trend={metric.trend}
            isPositive={metric.isPositive}
            icon={getMetricIcon(metric.id)}
          />
        ))}
      </div>

      {/* Main Content Grid: Recent Trips & Expense Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Trips Table (2 Columns) */}
        <div className="lg:col-span-2">
          <Card
            title="Recent & Upcoming Trips"
            subtitle="Live Operations"
            description="Active traveler bookings requiring monitoring or approval."
            headerAction={
              <Button variant="ghost" icon={<Filter size={14} />} title="Filter" className="text-xs px-2 py-1" />
            }
          >
            <div className="overflow-x-auto mt-2">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-border-subtle text-text-muted uppercase tracking-wider font-semibold">
                    <th className="py-2.5 px-3">Traveler</th>
                    <th className="py-2.5 px-3">Destination</th>
                    <th className="py-2.5 px-3">Dates</th>
                    <th className="py-2.5 px-3">Budget</th>
                    <th className="py-2.5 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {recentTrips.map((trip) => (
                    <tr key={trip.id} className="hover:bg-surface-container/60 transition-colors">
                      <td className="py-3 px-3">
                        <div className="font-semibold text-text-main">{trip.traveler}</div>
                        <div className="text-[10px] text-text-muted">{trip.role}</div>
                      </td>
                      <td className="py-3 px-3 font-medium text-text-main">{trip.destination}</td>
                      <td className="py-3 px-3 text-text-muted">{trip.dates}</td>
                      <td className="py-3 px-3 font-semibold text-text-main">{trip.cost}</td>
                      <td className="py-3 px-3 text-right">
                        <Badge title={trip.status} variant={trip.variant} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 pt-3 border-t border-border-subtle flex justify-between items-center text-xs">
              <span className="text-text-muted">Showing 4 of 18 active trips</span>
              <Button variant="ghost" icon={<ArrowUpRight size={14} />} title="View All Trips" className="text-xs text-primary" />
            </div>
          </Card>
        </div>

        {/* Expense Category Breakdown Sidebar (1 Column) */}
        <div className="space-y-6">
          <Card
            title="Spend Distribution"
            subtitle="Budget Allocation"
            description="Breakdown of corporate expenditure across categories."
          >
            <div className="space-y-4 mt-3">
              {expenseCategories.map((cat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-text-main">{cat.label}</span>
                    <span className="text-text-muted font-semibold">{cat.amount} ({cat.percentage})</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                    <div
                      className={`h-full ${cat.color}`}
                      style={{ width: cat.percentage }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-3 bg-surface-container/70 rounded-md border border-border-subtle text-xs space-y-2">
              <div className="font-semibold text-text-main flex items-center justify-between">
                <span>Policy Compliance</span>
                <span className="text-emerald-600 font-bold">96.4%</span>
              </div>
              <p className="text-[11px] text-text-muted leading-relaxed">
                96.4% of bookings adhered strictly to automated policy price caps this month.
              </p>
            </div>
          </Card>

          {/* Quick Action Card */}
          <div className="bg-primary text-white p-5 rounded-lg shadow-sm space-y-3">
            <h4 className="font-bold text-base leading-tight">Need to book an executive travel request?</h4>
            <p className="text-xs text-blue-100 leading-relaxed">
              Submit a fast-track approval workflow with pre-approved corporate policy limits.
            </p>
            <Button
              variant="secondary"
              icon={<Plus size={14} />}
              title="Create Fast-Track Request"
              className="w-full text-xs font-semibold mt-2 bg-white text-primary hover:bg-blue-50"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExecutiveDashboard;
