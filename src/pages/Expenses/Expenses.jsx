import React from 'react';
import { DollarSign, CheckCircle2, Clock, Upload, Trash2, X } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import StatCard from '../../components/common/StatCard';
import useExpensesData from '../../hooks/useExpensesData';

export function Expenses() {
  const { expenses, isModalOpen, setIsModalOpen, newExpense, setNewExpense, handleAddExpense, handleDeleteExpense, totalClaimed, totalApproved, totalPending } = useExpensesData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Despesas</h1>
          <p className="text-xs text-slate-500 mt-0.5">Envio de notas fiscais e acompanhamento de reembolsos.</p>
        </div>
        <Button variant="primary" icon={<Upload size={15} />} title="Nova Despesa" onClick={() => setIsModalOpen(true)} className="text-xs py-2 px-4" />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-modal border border-slate-200/60 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Novo Comprovante</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddExpense} className="space-y-3 text-xs">
              <div><label className="block font-semibold text-slate-700 mb-1">Fornecedor</label><input type="text" required value={newExpense.merchant} onChange={(e) => setNewExpense({ ...newExpense, merchant: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div><label className="block font-semibold text-slate-700 mb-1">Categoria</label><select value={newExpense.category} onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none bg-white"><option value="Alimentação & Almoço de Negócios">Alimentação</option><option value="Transporte Terrestre">Transporte</option><option value="Hospedagem">Hospedagem</option><option value="Telecomunicações & Dados">Telecomunicações</option><option value="Passagens Aéreas">Passagens Aéreas</option></select></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block font-semibold text-slate-700 mb-1">Valor (R$)</label><input type="number" step="0.01" required value={newExpense.amount} onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
                <div><label className="block font-semibold text-slate-700 mb-1">Viagem</label><input type="number" value={newExpense.tripId} onChange={(e) => setNewExpense({ ...newExpense, tripId: Number(e.target.value) })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              </div>
              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100"><Button variant="ghost" title="Cancelar" onClick={() => setIsModalOpen(false)} /><Button type="submit" variant="primary" title="Enviar" /></div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Solicitado" value={totalClaimed} subtitle="Soma de comprovantes" icon={<DollarSign size={18} />} />
        <StatCard title="Aprovado" value={totalApproved} subtitle="Agendado para pagamento" icon={<CheckCircle2 size={18} className="text-emerald-600" />} />
        <StatCard title="Pendente" value={totalPending} subtitle="Aguardando auditoria" icon={<Clock size={18} className="text-amber-600" />} />
      </div>

      <Card title="Comprovantes" subtitle="Histórico">
        <div className="overflow-x-auto mt-2">
          <table className="w-full text-left text-xs border-collapse">
            <thead><tr className="border-b border-slate-100 text-slate-400 uppercase tracking-wider text-[11px] font-semibold"><th className="py-2.5 px-3">Data</th><th className="py-2.5 px-3">Fornecedor</th><th className="py-2.5 px-3">Categoria</th><th className="py-2.5 px-3">Valor</th><th className="py-2.5 px-3">Status</th><th className="py-2.5 px-3 text-right">Ação</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {expenses.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 text-slate-900">{exp.date}</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">{exp.merchant}</td>
                  <td className="py-3 px-3 text-slate-500">{exp.category}</td>
                  <td className="py-3 px-3 font-bold text-brand">R$ {typeof exp.amount === 'number' ? exp.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : exp.amount}</td>
                  <td className="py-3 px-3"><Badge title={exp.status} variant={exp.variant} /></td>
                  <td className="py-3 px-3 text-right"><button onClick={() => handleDeleteExpense(exp.id)} className="text-slate-400 hover:text-red-500 p-1"><Trash2 size={15} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export default Expenses;
