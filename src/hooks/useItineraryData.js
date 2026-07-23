import { useState, useEffect, useCallback } from 'react';
import { itineraryAPI } from '../services/api';

export function useItineraryData() {
  const [days, setDays] = useState([]);
  const [selectedDay, setSelectedDay] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [tripMeta, setTripMeta] = useState({ tripId: 1, title: 'Global Tech Summit 2026', location: 'Londres, Reino Unido', dates: '24 Jul - 30 Jul, 2026' });

  const [newEvent, setNewEvent] = useState({
    time: '10:00', title: '', type: 'meeting', location: '', details: '', badge: 'Confirmado',
  });

  const fetchItinerary = useCallback(async () => {
    setIsLoading(true);
    const data = await itineraryAPI.getAll();
    if (data && data.length > 0) {
      setDays(data);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchItinerary(); }, [fetchItinerary]);

  const handleAddEvent = async (e) => {
    e.preventDefault();
    if (!newEvent.title) return;

    const dayData = days.find((d) => d.day === selectedDay);
    if (!dayData) return;

    const createdEvent = { ...newEvent, id: `ev-${Date.now()}` };
    const updatedEvents = [...dayData.events, createdEvent];

    await itineraryAPI.update(dayData.id, { events: updatedEvents });
    setDays((prev) => prev.map((d) => d.day === selectedDay ? { ...d, events: updatedEvents } : d));
    setNewEvent({ time: '10:00', title: '', type: 'meeting', location: '', details: '', badge: 'Confirmado' });
    setIsModalOpen(false);
  };

  const handleDeleteEvent = async (eventId) => {
    const dayData = days.find((d) => d.day === selectedDay);
    if (!dayData) return;

    const updatedEvents = dayData.events.filter((ev) => ev.id !== eventId);
    await itineraryAPI.update(dayData.id, { events: updatedEvents });
    setDays((prev) => prev.map((d) => d.day === selectedDay ? { ...d, events: updatedEvents } : d));
  };

  const exportPDF = () => {
    const content = JSON.stringify(days, null, 2);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `itinerario-TRIP-${tripMeta.tripId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return {
    selectedDay, setSelectedDay, days, tripMeta,
    isModalOpen, setIsModalOpen, newEvent, setNewEvent,
    handleAddEvent, handleDeleteEvent, exportPDF, isLoading,
  };
}

export default useItineraryData;
