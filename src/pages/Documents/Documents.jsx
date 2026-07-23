import React from 'react';
import { Download, Plus, Eye, Calendar, Lock, Trash2, X } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import useDocumentsData from '../../hooks/useDocumentsData';

export function Documents() {
  const { documents, isModalOpen, setIsModalOpen, newDoc, setNewDoc, handleAddDocument, handleDeleteDocument } = useDocumentsData();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Documentos</h1>
          <p className="text-xs text-slate-500 mt-0.5">Passaportes, vistos, seguros e autorizações.</p>
        </div>
        <Button variant="primary" icon={<Plus size={15} />} title="Novo Documento" onClick={() => setIsModalOpen(true)} className="text-xs py-2 px-4" />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-modal border border-slate-200/60 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Novo Documento</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddDocument} className="space-y-3 text-xs">
              <div><label className="block font-semibold text-slate-700 mb-1">Título</label><input type="text" required value={newDoc.title} onChange={(e) => setNewDoc({ ...newDoc, title: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div><label className="block font-semibold text-slate-700 mb-1">Tipo</label><select value={newDoc.type} onChange={(e) => setNewDoc({ ...newDoc, type: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none bg-white"><option value="Passaporte">Passaporte</option><option value="Visto de Viagem">Visto</option><option value="Apólice de Seguro">Seguro</option></select></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="block font-semibold text-slate-700 mb-1">Titular</label><input type="text" required value={newDoc.holder} onChange={(e) => setNewDoc({ ...newDoc, holder: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
                <div><label className="block font-semibold text-slate-700 mb-1">Validade</label><input type="text" required value={newDoc.expiry} onChange={(e) => setNewDoc({ ...newDoc, expiry: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              </div>
              <div><label className="block font-semibold text-slate-700 mb-1">Número</label><input type="text" required value={newDoc.number} onChange={(e) => setNewDoc({ ...newDoc, number: e.target.value })} className="w-full p-2.5 border border-slate-200 rounded-lg focus:border-brand outline-none" /></div>
              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100"><Button variant="ghost" title="Cancelar" onClick={() => setIsModalOpen(false)} /><Button type="submit" variant="primary" title="Salvar" /></div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {documents.map((doc) => (
          <Card key={doc.id} title={doc.title} subtitle={doc.type}
            headerAction={<div className="flex items-center gap-2"><Badge title={doc.status} variant={doc.variant} /><button onClick={() => handleDeleteDocument(doc.id)} className="text-slate-400 hover:text-red-500 p-1"><Trash2 size={15} /></button></div>}
          >
            <div className="space-y-3 mt-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-900"><Lock size={13} className="text-brand" /><span className="font-mono font-semibold">{doc.number}</span></div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1"><Calendar size={11} />Validade: {doc.expiry}</div>
              </div>
              <div className="flex justify-between text-slate-500 text-[11px]"><span>Titular:</span><span className="font-semibold text-slate-900">{doc.holder}</span></div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <Button variant="outline" icon={<Eye size={13} />} title="Ver" className="text-xs py-1 px-3" />
              <Button variant="secondary" icon={<Download size={13} />} title="Baixar" className="text-xs py-1 px-3" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Documents;
