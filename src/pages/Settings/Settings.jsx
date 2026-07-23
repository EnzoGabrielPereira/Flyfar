import React from 'react';
import { Save, Check } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import useSettingsData from '../../hooks/useSettingsData';

export function Settings() {
  const { profile, handleChange, handleSave, savedSuccess } = useSettingsData();

  const inputClass = 'w-full px-3 py-2.5 text-sm border border-slate-200 rounded-lg focus:border-brand focus:ring-1 focus:ring-brand/20 outline-none transition-all bg-white';

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Configurações</h1>
          <p className="text-xs text-slate-500 mt-0.5">Preferências de viagem, dados pessoais e limites de aprovação.</p>
        </div>
        {savedSuccess && (
          <div className="inline-flex items-center text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-md border border-emerald-200 font-semibold gap-1">
            <Check size={14} /> Salvo com sucesso!
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        <Card title="Perfil" subtitle="Informações Pessoais">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 text-xs">
            <div><label className="block font-semibold text-slate-700 mb-1.5">Nome</label><input type="text" value={profile.name} onChange={(e) => handleChange('name', e.target.value)} className={inputClass} /></div>
            <div><label className="block font-semibold text-slate-700 mb-1.5">Cargo</label><input type="text" value={profile.title} onChange={(e) => handleChange('title', e.target.value)} className={inputClass} /></div>
            <div><label className="block font-semibold text-slate-700 mb-1.5">E-mail</label><input type="email" value={profile.email} onChange={(e) => handleChange('email', e.target.value)} className={inputClass} /></div>
            <div><label className="block font-semibold text-slate-700 mb-1.5">Telefone</label><input type="text" value={profile.phone} onChange={(e) => handleChange('phone', e.target.value)} className={inputClass} /></div>
          </div>
        </Card>

        <Card title="Preferências de Viagem" subtitle="Padrões">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">Assento</label>
              <select value={profile.seatPreference} onChange={(e) => handleChange('seatPreference', e.target.value)} className={inputClass}>
                <option value="Janela">Janela</option>
                <option value="Corredor">Corredor</option>
                <option value="Espaço Extra">Espaço Extra</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">Refeição</label>
              <select value={profile.mealPreference} onChange={(e) => handleChange('mealPreference', e.target.value)} className={inputClass}>
                <option value="Padrão">Padrão</option>
                <option value="Vegetariana">Vegetariana</option>
                <option value="Sem Glúten">Sem Glúten</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" icon={<Save size={15} />} title="Salvar Configurações" className="py-2.5 px-6" />
        </div>
      </form>
    </div>
  );
}

export default Settings;
