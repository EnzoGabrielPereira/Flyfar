import { useState, useEffect, useCallback } from 'react';
import { transportationAPI } from '../services/api';

export function useTransportationData() {
  const [transportationList, setTransportationList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [newTrans, setNewTrans] = useState({
    title: '', category: 'Voo Aéreo', route: '',
    schedule: '', classType: '', cost: '', status: 'Confirmado',
  });

  const fetchTransportation = useCallback(async () => {
    setIsLoading(true);
    const data = await transportationAPI.getAll();
    if (data) setTransportationList(data);
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchTransportation(); }, [fetchTransportation]);

  const handleAddTransportation = async (e) => {
    e.preventDefault();
    if (!newTrans.title || !newTrans.route) return;

    const costNum = Number(newTrans.cost) || 1200;
    const created = await transportationAPI.create({
      ...newTrans,
      cost: costNum,
      reference: `Ref: #${Math.floor(10000 + Math.random() * 90000)}`,
      variant: newTrans.status === 'Confirmado' ? 'success' : 'warning',
    });

    if (created) setTransportationList((prev) => [created, ...prev]);
    setNewTrans({ title: '', category: 'Voo Aéreo', route: '', schedule: '', classType: '', cost: '', status: 'Confirmado' });
    setIsModalOpen(false);
  };

  const handleDeleteTransportation = async (id) => {
    await transportationAPI.delete(id);
    setTransportationList((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    transportationList, isModalOpen, setIsModalOpen, newTrans, setNewTrans,
    handleAddTransportation, handleDeleteTransportation, isLoading,
  };
}

export default useTransportationData;
