import { useState, useEffect, useCallback } from 'react';
import { profileAPI } from '../services/api';

export function useSettingsData() {
  const [profile, setProfile] = useState({
    name: '', title: '', email: '', phone: '',
    seatPreference: 'Janela', mealPreference: 'Vegetariana',
  });
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    const data = await profileAPI.get();
    if (data) setProfile(data);
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);

  const handleChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    await profileAPI.update(profile);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return { profile, handleChange, handleSave, savedSuccess, isLoading };
}

export default useSettingsData;
