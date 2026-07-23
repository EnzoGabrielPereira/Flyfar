import React from 'react';
import { MapPin, Calendar, CheckCircle2, Download, Plus, Trash2, X } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import useAccommodationData from '../../hooks/useAccommodationData';

export function Accommodation() {
  const { hotels, isModalOpen, setIsModalOpen, newHotel, setNewHotel, handleAddHotel, handleDeleteHotel, downloadVoucher } = useAccommodationData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Hospedagem</h1>
          <p className="text-xs text-slate-500 mt-0.5">Reservas de hotéis, vouchers e políticas de diárias.</p>
        </div>
        <Button variant="primary" icon={<Plus size={15} />} title="Reservar Hotel" onClick={() => setIsModalOpen(true)} className="text-xs py-2 px-4" />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-modal border border-slate-200/60 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Nova Reserva</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddHotel} className="space-y-3 text-xs">
              <div><label className="block font-semibold text-slate-700 mb-1">Hotel</label><input type="text" required value={newHotel.name} onChange={(e) => setNewHotel({ ...newHotel, name: e.target.value })} placeholder="Ex: Hilton Garden Inn" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div><label className="block font-semibold text-slate-700 mb-1">Local</label><input type="text" required value={newHotel.location} onChange={(e) => setNewHotel({ ...newHotel, location: e.target.value })} placeholder="Endereço" className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block font-semibold text-slate-700 mb-1">Check-In</label><input type="text" required value={newHotel.checkIn} onChange={(e) => setNewHotel({ ...newHotel, checkIn: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
                <div><label className="block font-semibold text-slate-700 mb-1">Valor/Diária (R$)</label><input type="number" required value={newHotel.ratePerNight} onChange={(e) => setNewHotel({ ...newHotel, ratePerNight: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              </div>
              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100"><Button variant="ghost" title="Cancelar" onClick={() => setIsModalOpen(false)} /><Button type="submit" variant="primary" title="Salvar" /></div>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-5">
        {hotels.map((hotel) => (
          <Card key={hotel.id} title={hotel.name} subtitle={hotel.rating}
            headerAction={<div className="flex items-center gap-2"><Badge title={hotel.status} variant={hotel.status === 'Confirmado' ? 'success' : 'warning'} /><button onClick={() => handleDeleteHotel(hotel.id)} className="text-slate-400 hover:text-red-500 p-1"><Trash2 size={15} /></button></div>}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-2">
              <div className="md:col-span-2 space-y-3">
                <div className="flex items-center text-xs text-slate-800 font-semibold gap-2"><MapPin size={15} className="text-brand" />{hotel.location}</div>
                <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100 text-xs">
                  <div><span className="text-[10px] text-slate-400 font-semibold block uppercase">Check-In</span><span className="font-semibold text-slate-900 flex items-center gap-1 mt-0.5"><Calendar size={13} className="text-brand" />{hotel.checkIn}</span></div>
                  <div><span className="text-[10px] text-slate-400 font-semibold block uppercase">Check-Out</span><span className="font-semibold text-slate-900 flex items-center gap-1 mt-0.5"><Calendar size={13} className="text-brand" />{hotel.checkOut}</span></div>
                </div>
                <div className="text-xs space-y-1">
                  <span className="font-semibold text-slate-700 block">Comodidades:</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {hotel.amenities.map((item, idx) => (<span key={idx} className="inline-flex items-center text-[11px] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md text-slate-600 gap-1"><CheckCircle2 size={11} className="text-emerald-500" />{item}</span>))}
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex flex-col justify-between text-xs">
                <div className="space-y-2">
                  <div className="flex justify-between text-slate-500"><span>Quarto:</span><span className="font-semibold text-slate-900">{hotel.roomType}</span></div>
                  <div className="flex justify-between text-slate-500"><span>Diária:</span><span className="font-semibold text-slate-900">R$ {typeof hotel.ratePerNight === 'number' ? hotel.ratePerNight.toLocaleString('pt-BR') : hotel.ratePerNight}</span></div>
                  <div className="flex justify-between text-slate-500"><span>Noites:</span><span className="font-semibold text-slate-900">{hotel.nights}</span></div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-sm"><span>Total:</span><span className="text-brand">R$ {typeof hotel.totalCost === 'number' ? hotel.totalCost.toLocaleString('pt-BR') : hotel.totalCost}</span></div>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-[11px] text-slate-500 flex justify-between"><span>Voucher:</span><span className="font-mono font-bold text-slate-900">{hotel.confirmationCode}</span></div>
                  <Button variant="outline" icon={<Download size={13} />} title="Baixar Voucher" onClick={() => downloadVoucher(hotel.confirmationCode)} className="w-full text-xs py-1.5" />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Accommodation;
