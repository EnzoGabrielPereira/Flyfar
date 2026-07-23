import React from 'react';
import {
  DollarSign,
  Briefcase,
  PlaneTakeoff,
  Clock,
  ArrowUpRight,
  Download,
  Filter,
  Plus,
  MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import StatCard from '../../components/common/StatCard';
import useDashboardData from '../../hooks/useDashboardData';

// React Bits inspired components for extraordinary UI/UX
import GradientText from '../../components/reactbits/GradientText';
import SplitText from '../../components/reactbits/SplitText';
import SpotlightCard from '../../components/reactbits/SpotlightCard';
import FadeIn from '../../components/reactbits/FadeIn';
import GlowBorder from '../../components/reactbits/GlowBorder';

export function ExecutiveDashboard() {
  const navigate = useNavigate();
  const {
    timeRange,
    setTimeRange,
    metrics,
    recentTrips,
    expenseCategories,
  } = useDashboardData();

  const getMetricIcon = (id) => {
    switch (id) {
      case 'spend': return <DollarSign size={18} />;
      case 'trips': return <Briefcase size={18} />;
      case 'flights': return <PlaneTakeoff size={18} />;
      case 'approvals': return <Clock size={18} />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner with GlowBorder */}
      <FadeIn direction="up" delay={0}>
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-brand via-indigo-600 to-violet-700 text-white p-6 sm:p-8">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-60 pointer-events-none overflow-hidden hidden sm:block">
            <img
              src="/images/jet.png"
              alt="Jato Executivo"
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/60 to-transparent" />
          </div>

          <div className="relative z-10 max-w-lg space-y-3">
            <span className="inline-flex items-center gap-1.5 text-indigo-200 text-[11px] font-semibold uppercase tracking-wider bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Operações Inteligentes
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              <SplitText text="Gestão de Viagens Corporativas" delay={25} />
            </h1>

            <p className="text-sm text-indigo-100/80 leading-relaxed max-w-md">
              Controle voos, orçamentos e aprovações em tempo real com o novo padrão da indústria.
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <Button
                variant="primary"
                icon={<Plus size={15} />}
                title="Nova Viagem"
                onClick={() => navigate('/trips')}
                className="bg-white text-brand hover:bg-indigo-50 text-xs py-2.5 px-4 font-bold shadow-soft"
              />
              <Button
                variant="ghost"
                icon={<Download size={15} />}
                title="Relatório"
                className="text-white/80 hover:text-white hover:bg-white/10 text-xs py-2.5 px-4"
              />
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Time Range Filter & Header */}
      <FadeIn direction="up" delay={100}>
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            <GradientText>Métricas do Período</GradientText>
          </h2>
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs shadow-soft">
            {[
              { id: 'semana', label: 'Semana' },
              { id: 'mes', label: 'Mês' },
              { id: 'trimestre', label: 'Trimestre' },
              { id: 'ano', label: 'Ano' },
            ].map((range) => (
              <button
                key={range.id}
                onClick={() => setTimeRange(range.id)}
                className={`px-3 py-1.5 rounded-md font-medium transition-all ${
                  timeRange === range.id
                    ? 'bg-brand text-white shadow-soft font-bold'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Metrics Grid with Spotlight effect */}
      <FadeIn direction="up" delay={200}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric) => (
            <SpotlightCard key={metric.id} spotlightColor="rgba(99, 102, 241, 0.08)">
              <StatCard
                title={metric.title}
                value={metric.value}
                subtitle={metric.subtitle}
                trend={metric.trend}
                isPositive={metric.isPositive}
                icon={getMetricIcon(metric.id)}
                className="border-none shadow-none hover:shadow-none"
              />
            </SpotlightCard>
          ))}
        </div>
      </FadeIn>

      {/* Destinations */}
      <FadeIn direction="up" delay={300}>
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <MapPin size={16} className="text-brand" />
            Destinos em Destaque
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { city: 'Londres (LHR)', country: 'Reino Unido', img: '/images/london.png', trips: '8 Viagens Ativas', avg: 'R$ 21.400' },
              { city: 'Tóquio (HND)', country: 'Japão', img: '/images/tokyo.png', trips: '5 Viagens Agendadas', avg: 'R$ 34.750' },
            ].map((dest) => (
              <SpotlightCard key={dest.city} noPadding className="overflow-hidden group" spotlightColor="rgba(99, 102, 241, 0.08)">
                <div className="h-40 overflow-hidden relative">
                  <img src={dest.img} alt={dest.city} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 text-white">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-muted">{dest.country}</span>
                    <h4 className="text-base font-bold">{dest.city}</h4>
                  </div>
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">{dest.trips}</span>
                  <span className="font-bold text-brand">{dest.avg} médio</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Recent Trips + Expense Breakdown */}
      <FadeIn direction="up" delay={400}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <SpotlightCard>
              <Card
                title="Viagens Recentes"
                subtitle="Operações"
                className="border-none shadow-none hover:shadow-none"
                headerAction={
                  <Button variant="ghost" icon={<Filter size={14} />} title="Filtrar" className="text-xs px-2 py-1" />
                }
              >
                <div className="overflow-x-auto mt-2">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 uppercase tracking-wider text-[11px] font-semibold">
                        <th className="py-2.5 px-3">Viajante</th>
                        <th className="py-2.5 px-3">Destino</th>
                        <th className="py-2.5 px-3">Datas</th>
                        <th className="py-2.5 px-3">Orçamento</th>
                        <th className="py-2.5 px-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {recentTrips.map((trip) => (
                        <tr key={trip.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-3 font-semibold text-slate-900">{trip.traveler}</td>
                          <td className="py-3 px-3 text-slate-600">{trip.destination}</td>
                          <td className="py-3 px-3 text-slate-500">{trip.dates}</td>
                          <td className="py-3 px-3 font-bold text-brand">R$ {typeof trip.budget === 'number' ? trip.budget.toLocaleString('pt-BR') : trip.budget}</td>
                          <td className="py-3 px-3 text-right">
                            <Badge title={trip.status} variant={trip.variant} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-400">Exibindo {recentTrips.length} viagens</span>
                  <Button variant="ghost" icon={<ArrowUpRight size={14} />} title="Ver Todas" onClick={() => navigate('/trips')} className="text-xs text-brand font-semibold" />
                </div>
              </Card>
            </SpotlightCard>
          </div>

          <div>
            <SpotlightCard>
              <Card title="Gastos por Categoria" subtitle="Alocação" className="border-none shadow-none hover:shadow-none">
                <div className="space-y-4 mt-3">
                  {expenseCategories.map((cat, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-700 font-medium">{cat.label}</span>
                        <span className="text-slate-500 font-semibold">{cat.percentage}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${cat.color}`}
                          style={{ width: cat.percentage }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs">
                  <div className="flex items-center justify-between font-semibold">
                    <span className="text-slate-700">Conformidade</span>
                    <span className="text-emerald-600 font-bold">96,4%</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    96,4% das reservas seguem a política de preço.
                  </p>
                </div>
              </Card>
            </SpotlightCard>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

export default ExecutiveDashboard;
