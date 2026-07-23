import React from 'react';
import { Plane, Car, Navigation, Clock, Plus, ExternalLink, Trash2, X } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import useTransportationData from '../../hooks/useTransportationData';

export function Transportation() {
  const { transportationList, isModalOpen, setIsModalOpen, newTrans, setNewTrans, handleAddTransportation, handleDeleteTransportation } = useTransportationData();

  const getIcon = (cat) => {
    switch (cat) { case 'Voo Aéreo': return <Plane size={18} className="text-brand" />; case 'Aluguel de Carro': return <Car size={18} className="text-emerald-600" />; default: return <Navigation size={18} className="text-amber-600" />; }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Transporte</h1>
          <p className="text-xs text-slate-500 mt-0.5">Voos, motoristas e locação de veículos.</p>
        </div>
        <Button variant="primary" icon={<Plus size={15} />} title="Adicionar" onClick={() => setIsModalOpen(true)} className="text-xs py-2 px-4" />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-modal border border-slate-200/60 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Novo Transporte</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddTransportation} className="space-y-3 text-xs">
              <div><label className="block font-semibold text-slate-700 mb-1">Título</label><input type="text" required value={newTrans.title} onChange={(e) => setNewTrans({ ...newTrans, title: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div><label className="block font-semibold text-slate-700 mb-1">Categoria</label><select value={newTrans.category} onChange={(e) => setNewTrans({ ...newTrans, category: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none bg-white"><option value="Voo Aéreo">Voo Aéreo</option><option value="Traslado Executivo">Traslado</option><option value="Aluguel de Carro">Aluguel de Carro</option></select></div>
              <div><label className="block font-semibold text-slate-700 mb-1">Rota</label><input type="text" required value={newTrans.route} onChange={(e) => setNewTrans({ ...newTrans, route: e.target.value })} placeholder="Ex: GRU → MIA" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block font-semibold text-slate-700 mb-1">Horário</label><input type="text" required value={newTrans.schedule} onChange={(e) => setNewTrans({ ...newTrans, schedule: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
                <div><label className="block font-semibold text-slate-700 mb-1">Custo (R$)</label><input type="number" required value={newTrans.cost} onChange={(e) => setNewTrans({ ...newTrans, cost: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              </div>
              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100"><Button variant="ghost" title="Cancelar" onClick={() => setIsModalOpen(false)} /><Button type="submit" variant="primary" title="Salvar" /></div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {transportationList.map((item) => (
          <Card key={item.id} title={item.title} subtitle={item.category}
            headerAction={<div className="flex items-center gap-2"><Badge title={item.status} variant={item.variant} /><button onClick={() => handleDeleteTransportation(item.id)} className="text-slate-400 hover:text-red-500 p-1"><Trash2 size={15} /></button></div>}
            className="flex flex-col justify-between"
          >
            <div className="space-y-3 my-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-start gap-3">
                <div className="p-2 bg-white rounded-lg border border-slate-100">{getIcon(item.category)}</div>
                <div>
                  <div className="font-semibold text-slate-900 leading-snug">{item.route}</div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-1"><Clock size={11} />{item.schedule}</div>
                </div>
              </div>
              <div className="flex justify-between text-slate-500 text-[11px]"><span>Classe:</span><span className="font-semibold text-slate-900">{item.classType}</span></div>
              <div className="flex justify-between text-slate-500 text-[11px]"><span>Ref:</span><span className="font-mono font-semibold text-slate-900">{item.reference}</span></div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Custo</span>
                <span className="text-sm font-extrabold text-brand">R$ {typeof item.cost === 'number' ? item.cost.toLocaleString('pt-BR') : item.cost}</span>
              </div>
              <Button variant="outline" icon={<ExternalLink size={13} />} title="Detalhes" className="text-xs py-1 px-3" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Transportation;
