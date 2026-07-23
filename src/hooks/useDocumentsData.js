import { useState, useEffect, useCallback } from 'react';
import { documentsAPI } from '../services/api';

export function useDocumentsData() {
  const [documents, setDocuments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [newDoc, setNewDoc] = useState({
    title: '', type: 'Visto de Viagem', holder: '', expiry: '', number: '',
  });

  const fetchDocuments = useCallback(async () => {
    setIsLoading(true);
    const data = await documentsAPI.getAll();
    if (data) setDocuments(data);
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchDocuments(); }, [fetchDocuments]);

  const handleAddDocument = async (e) => {
    e.preventDefault();
    if (!newDoc.title || !newDoc.holder) return;

    const created = await documentsAPI.create({
      ...newDoc, status: 'Válido', variant: 'success',
    });

    if (created) setDocuments((prev) => [created, ...prev]);
    setNewDoc({ title: '', type: 'Visto de Viagem', holder: '', expiry: '', number: '' });
    setIsModalOpen(false);
  };

  const handleDeleteDocument = async (id) => {
    await documentsAPI.delete(id);
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  return {
    documents, isModalOpen, setIsModalOpen, newDoc, setNewDoc,
    handleAddDocument, handleDeleteDocument, isLoading,
  };
}

export default useDocumentsData;
