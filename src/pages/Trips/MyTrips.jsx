import React from 'react';
import { Search, Plus, MapPin, Calendar, Building2, Ticket, ArrowUpRight, Trash2, X } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import useTripsData from '../../hooks/useTripsData';

export function MyTrips() {
  const {
    activeTab, setActiveTab, searchQuery, setSearchQuery,
    filteredTrips, totalTrips, isModalOpen, setIsModalOpen,
    newTrip, setNewTrip, handleAddTrip, handleDeleteTrip,
  } = useTripsData();

  const getTripImage = (destination) => {
    if (destination.toLowerCase().includes('londres')) return '/images/london.png';
    if (destination.toLowerCase().includes('tóquio') || destination.toLowerCase().includes('tokyo')) return '/images/tokyo.png';
    return '/images/jet.png';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Minhas Viagens</h1>
          <p className="text-xs text-slate-500 mt-0.5">Gerencie e acompanhe itinerários de viagens corporativas.</p>
        </div>
        <Button variant="primary" icon={<Plus size={15} />} title="Nova Viagem" onClick={() => setIsModalOpen(true)} className="text-xs py-2 px-4" />
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full shadow-modal border border-slate-200/60 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Nova Viagem</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddTrip} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Título</label>
                <input type="text" required value={newTrip.title} onChange={(e) => setNewTrip({ ...newTrip, title: e.target.value })} placeholder="Ex: Visita ao Cliente NY" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand focus:ring-1 focus:ring-brand/20 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Destino</label>
                  <input type="text" required value={newTrip.destination} onChange={(e) => setNewTrip({ ...newTrip, destination: e.target.value })} placeholder="Ex: Londres (LHR)" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Viajante</label>
                  <input type="text" required value={newTrip.traveler} onChange={(e) => setNewTrip({ ...newTrip, traveler: e.target.value })} placeholder="Nome" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Datas</label>
                  <input type="text" required value={newTrip.dates} onChange={(e) => setNewTrip({ ...newTrip, dates: e.target.value })} placeholder="10 Out - 15 Out" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Orçamento (R$)</label>
                  <input type="number" required value={newTrip.budget} onChange={(e) => setNewTrip({ ...newTrip, budget: e.target.value })} placeholder="15000" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" />
                </div>
              </div>
              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <Button variant="ghost" title="Cancelar" onClick={() => setIsModalOpen(false)} />
                <Button type="submit" variant="primary" title="Salvar" />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs">
          {[
            { id: 'todas', label: `Todas (${totalTrips})` },
            { id: 'ativas', label: 'Em Andamento' },
            { id: 'proximas', label: 'Próximas' },
            { id: 'concluidas', label: 'Concluídas' },
          ].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-3 py-1.5 rounded-md font-medium transition-all ${activeTab === tab.id ? 'bg-brand text-white shadow-soft' : 'text-slate-500 hover:text-slate-700'}`}>
              {tab.label}
            </button>
          ))}
        </div>
        <div className="relative w-64">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Buscar..." className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:border-brand outline-none" />
        </div>
      </div>

      {/* Trip Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredTrips.map((trip) => (
          <Card key={trip.id} title={trip.title} subtitle={trip.type} image={getTripImage(trip.destination)}
            headerAction={
              <div className="flex items-center gap-2">
                <Badge title={trip.status} variant={trip.variant} />
                <button onClick={() => handleDeleteTrip(trip.id)} className="text-slate-400 hover:text-red-500 p-1 transition-colors"><Trash2 size={15} /></button>
              </div>
            }
          >
            <div className="space-y-2 my-2 text-xs">
              <div className="flex items-center text-slate-800 font-semibold"><MapPin size={14} className="text-brand mr-2" />{trip.destination}</div>
              <div className="flex items-center text-slate-500"><Calendar size={14} className="mr-2 text-slate-400" />{trip.dates}</div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                <div className="flex items-center text-slate-500"><Building2 size={13} className="mr-1.5 text-slate-400" />{trip.hotel || 'A definir'}</div>
                <div className="flex items-center text-slate-500"><Ticket size={13} className="mr-1.5 text-slate-400" />{trip.airline || 'A definir'}</div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Custo</span>
                <span className="text-sm font-extrabold text-brand">{typeof trip.budget === 'number' ? `R$ ${trip.budget.toLocaleString('pt-BR')}` : trip.budget}</span>
              </div>
              <Button variant="outline" icon={<ArrowUpRight size={13} />} title="Itinerário" className="text-xs py-1.5 px-3" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default MyTrips;
