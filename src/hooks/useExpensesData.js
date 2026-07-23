import { useState, useEffect, useMemo, useCallback } from 'react';
import { expensesAPI } from '../services/api';

export function useExpensesData() {
  const [expenses, setExpenses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [newExpense, setNewExpense] = useState({
    merchant: '', category: 'Alimentação & Almoço de Negócios',
    amount: '', tripId: 1, date: new Date().toLocaleDateString('pt-BR'),
    status: 'Pendente de Auditoria',
  });

  const fetchExpenses = useCallback(async () => {
    setIsLoading(true);
    const data = await expensesAPI.getAll();
    if (data) setExpenses(data);
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchExpenses(); }, [fetchExpenses]);

  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!newExpense.merchant || !newExpense.amount) return;

    const created = await expensesAPI.create({
      ...newExpense,
      amount: Number(newExpense.amount),
      variant: 'warning',
    });

    if (created) setExpenses((prev) => [created, ...prev]);
    setNewExpense({ merchant: '', category: 'Alimentação & Almoço de Negócios', amount: '', tripId: 1, date: new Date().toLocaleDateString('pt-BR'), status: 'Pendente de Auditoria' });
    setIsModalOpen(false);
  };

  const handleDeleteExpense = async (id) => {
    await expensesAPI.delete(id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const totals = useMemo(() => {
    const claimed = expenses.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    const approved = expenses.filter((e) => e.status === 'Aprovado').reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    const pending = claimed - approved;

    return {
      totalClaimed: `R$ ${claimed.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      totalApproved: `R$ ${approved.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
      totalPending: `R$ ${pending.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
    };
  }, [expenses]);

  return {
    expenses, isModalOpen, setIsModalOpen, newExpense, setNewExpense,
    handleAddExpense, handleDeleteExpense, isLoading, ...totals,
  };
}

export default useExpensesData;
