import { useState, useEffect, useMemo, useCallback } from 'react';
import { tripsAPI } from '../services/api';

export function useTripsData() {
  const [trips, setTrips] = useState([]);
  const [activeTab, setActiveTab] = useState('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [newTrip, setNewTrip] = useState({
    title: '', destination: '', dates: '', traveler: '', budget: '',
    type: 'Reunião com Cliente', hotel: '', airline: '', status: 'Confirmado',
  });

  const fetchTrips = useCallback(async () => {
    setIsLoading(true);
    const data = await tripsAPI.getAll();
    if (data) setTrips(data);
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchTrips(); }, [fetchTrips]);

  const handleAddTrip = async (e) => {
    e.preventDefault();
    if (!newTrip.title || !newTrip.destination || !newTrip.traveler) return;

    const created = await tripsAPI.create({
      ...newTrip,
      budget: Number(newTrip.budget) || 5000,
      variant: newTrip.status === 'Confirmado' ? 'success' : newTrip.status === 'Pendente' ? 'warning' : 'primary',
    });

    if (created) setTrips((prev) => [created, ...prev]);
    setNewTrip({ title: '', destination: '', dates: '', traveler: '', budget: '', type: 'Reunião com Cliente', hotel: '', airline: '', status: 'Confirmado' });
    setIsModalOpen(false);
  };

  const handleDeleteTrip = async (id) => {
    await tripsAPI.delete(id);
    setTrips((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTrips = useMemo(() => {
    return trips.filter((trip) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = trip.title.toLowerCase().includes(q) ||
        trip.destination.toLowerCase().includes(q) ||
        trip.traveler.toLowerCase().includes(q);

      if (activeTab === 'todas') return matchesSearch;
      if (activeTab === 'proximas') return matchesSearch && (trip.status === 'Confirmado' || trip.status === 'Pendente');
      if (activeTab === 'ativas') return matchesSearch && trip.status === 'Em Andamento';
      if (activeTab === 'concluidas') return matchesSearch && trip.status === 'Concluído';
      return matchesSearch;
    });
  }, [trips, activeTab, searchQuery]);

  return {
    trips, activeTab, setActiveTab, searchQuery, setSearchQuery,
    filteredTrips, totalTrips: trips.length, isModalOpen, setIsModalOpen,
    newTrip, setNewTrip, handleAddTrip, handleDeleteTrip, isLoading,
  };
}

export default useTripsData;
