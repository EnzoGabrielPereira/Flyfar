import { useState, useEffect, useCallback } from 'react';
import { hotelsAPI } from '../services/api';

export function useAccommodationData() {
  const [hotels, setHotels] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [newHotel, setNewHotel] = useState({
    name: '', rating: 'Executivo 5 Estrelas', location: '',
    roomType: 'Quarto Executivo', checkIn: '', checkOut: '', ratePerNight: '', status: 'Confirmado',
  });

  const fetchHotels = useCallback(async () => {
    setIsLoading(true);
    const data = await hotelsAPI.getAll();
    if (data) setHotels(data);
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchHotels(); }, [fetchHotels]);

  const handleAddHotel = async (e) => {
    e.preventDefault();
    if (!newHotel.name || !newHotel.location) return;

    const rate = Number(newHotel.ratePerNight) || 1500;
    const created = await hotelsAPI.create({
      ...newHotel,
      ratePerNight: rate,
      nights: 3,
      totalCost: rate * 3,
      confirmationCode: `#HTL-${Math.floor(1000 + Math.random() * 9000)}`,
      amenities: ['Wi-Fi Grátis', 'Café da Manhã', 'Academia'],
    });

    if (created) setHotels((prev) => [created, ...prev]);
    setNewHotel({ name: '', rating: 'Executivo 5 Estrelas', location: '', roomType: 'Quarto Executivo', checkIn: '', checkOut: '', ratePerNight: '', status: 'Confirmado' });
    setIsModalOpen(false);
  };

  const handleDeleteHotel = async (id) => {
    await hotelsAPI.delete(id);
    setHotels((prev) => prev.filter((h) => h.id !== id));
  };

  const downloadVoucher = (code) => {
    alert(`Voucher ${code} gerado com sucesso!`);
  };

  return {
    hotels, isModalOpen, setIsModalOpen, newHotel, setNewHotel,
    handleAddHotel, handleDeleteHotel, downloadVoucher, isLoading,
  };
}

export default useAccommodationData;
