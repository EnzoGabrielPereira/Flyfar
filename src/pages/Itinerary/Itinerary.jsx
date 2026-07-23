import React from 'react';
import { Calendar, Clock, MapPin, Plane, Hotel, Utensils, Users, Download, Plus, Trash2, X } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import useItineraryData from '../../hooks/useItineraryData';

export function Itinerary() {
  const { selectedDay, setSelectedDay, days, tripMeta, isModalOpen, setIsModalOpen, newEvent, setNewEvent, handleAddEvent, handleDeleteEvent, exportPDF } = useItineraryData();

  const getIcon = (type) => {
    switch (type) {
      case 'flight': case 'arrival': return <Plane size={15} className="text-brand" />;
      case 'hotel': return <Hotel size={15} className="text-emerald-600" />;
      case 'dining': return <Utensils size={15} className="text-amber-600" />;
      default: return <Users size={15} className="text-blue-600" />;
    }
  };

  const currentDay = days.find((d) => d.day === selectedDay) || days[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs"><span className="font-bold text-brand uppercase tracking-wider">TRIP-{tripMeta.tripId}</span><span className="text-slate-300">•</span><span className="text-slate-500">{tripMeta.location}</span></div>
          <h1 className="text-xl font-bold text-slate-900 mt-0.5">{tripMeta.title}</h1>
          <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><Calendar size={13} />{tripMeta.dates}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="primary" icon={<Plus size={15} />} title="Evento" onClick={() => setIsModalOpen(true)} className="text-xs py-1.5 px-3" />
          <Button variant="outline" icon={<Download size={14} />} title="Exportar" onClick={exportPDF} className="text-xs py-1.5" />
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-modal border border-slate-200/60 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Novo Evento — Dia {selectedDay}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddEvent} className="space-y-3 text-xs">
              <div><label className="block font-semibold text-slate-700 mb-1">Título</label><input type="text" required value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} placeholder="Ex: Reunião com VP" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block font-semibold text-slate-700 mb-1">Horário</label><input type="text" required value={newEvent.time} onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
                <div><label className="block font-semibold text-slate-700 mb-1">Tipo</label><select value={newEvent.type} onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none bg-white"><option value="flight">Voo</option><option value="hotel">Hotel</option><option value="meeting">Reunião</option><option value="dining">Refeição</option></select></div>
              </div>
              <div><label className="block font-semibold text-slate-700 mb-1">Local</label><input type="text" value={newEvent.location} onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100"><Button variant="ghost" title="Cancelar" onClick={() => setIsModalOpen(false)} /><Button type="submit" variant="primary" title="Salvar" /></div>
            </form>
          </div>
        </div>
      )}

      {/* Day Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {days.map((d) => (
          <button key={d.day} onClick={() => setSelectedDay(d.day)} className={`px-4 py-2 rounded-lg border text-xs font-medium whitespace-nowrap transition-all ${selectedDay === d.day ? 'bg-brand text-white border-brand shadow-soft' : 'bg-white text-slate-600 border-slate-200 hover:border-brand/40'}`}>
            <div className="font-bold">Dia {d.day}</div>
            <div className="text-[10px] opacity-80">{d.date}</div>
          </button>
        ))}
      </div>

      {/* Timeline */}
      {currentDay && (
        <Card title={`Dia ${currentDay.day} — ${currentDay.date}`} subtitle="Agenda">
          <div className="relative border-l-2 border-slate-200 ml-4 space-y-5 my-4 pl-6">
            {currentDay.events.map((event) => (
              <div key={event.id} className="relative">
                <div className="absolute -left-[33px] top-1 p-1.5 rounded-full bg-white border border-slate-200 shadow-soft">{getIcon(event.type)}</div>
                <div className="bg-slate-50 border border-slate-100 p-4 rounded-lg space-y-2 hover:border-brand/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand flex items-center gap-1"><Clock size={13} />{event.time}</span>
                    <div className="flex items-center gap-2">
                      <Badge title={event.badge} variant="primary" />
                      <button onClick={() => handleDeleteEvent(event.id)} className="text-slate-400 hover:text-red-500 p-0.5"><Trash2 size={13} /></button>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{event.title}</h3>
                  {event.location && <div className="flex items-center text-xs text-slate-500 gap-1"><MapPin size={13} className="text-slate-400" />{event.location}</div>}
                  {event.details && <p className="text-xs text-slate-500 bg-white p-2 rounded border border-slate-100">{event.details}</p>}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

export default Itinerary;
