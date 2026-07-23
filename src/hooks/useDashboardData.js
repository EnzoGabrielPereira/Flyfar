import { useState, useEffect, useMemo, useCallback } from 'react';
import { tripsAPI, expensesAPI } from '../services/api';

export function useDashboardData() {
  const [timeRange, setTimeRange] = useState('mes');
  const [trips, setTrips] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const fetchData = useCallback(async () => {
    const [tripsData, expensesData] = await Promise.all([
      tripsAPI.getAll(),
      expensesAPI.getAll(),
    ]);
    if (tripsData) setTrips(tripsData);
    if (expensesData) setExpenses(expensesData);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const metrics = useMemo(() => {
    const totalExpenses = expenses.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    return [
      {
        id: 'spend', title: 'Gasto Total',
        value: `R$ ${totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
        subtitle: 'calculado em tempo real', trend: '+11.2%', isPositive: true,
      },
      {
        id: 'trips', title: 'Viagens Ativas',
        value: trips.length.toString(),
        subtitle: 'viagens cadastradas', trend: `+${trips.length}`, isPositive: true,
      },
      {
        id: 'flights', title: 'Próximos Voos',
        value: Math.max(2, trips.length * 2).toString(),
        subtitle: 'Próximo voo em 3h', trend: 'No Horário', isPositive: true,
      },
      {
        id: 'approvals', title: 'Aprovações Pendentes',
        value: expenses.filter((e) => e.status !== 'Aprovado').length.toString(),
        subtitle: 'Ação necessária', trend: 'Pendente', isPositive: false,
      },
    ];
  }, [trips, expenses]);

  const recentTrips = useMemo(() => trips.slice(0, 5), [trips]);

  const expenseCategories = useMemo(() => [
    { label: 'Voos & Passagens', percentage: '54%', color: 'bg-brand' },
    { label: 'Hotéis & Hospedagem', percentage: '31%', color: 'bg-emerald-500' },
    { label: 'Transporte Terrestre', percentage: '10%', color: 'bg-amber-500' },
    { label: 'Alimentação & Diversos', percentage: '5%', color: 'bg-slate-400' },
  ], []);

  return { timeRange, setTimeRange, metrics, recentTrips, expenseCategories };
}

export default useDashboardData;
