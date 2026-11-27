import { useCallback, useEffect, useState } from 'react';
import {
  createInternshipEntry,
  deleteInternshipEntry,
  fetchInternshipsForUser,
  updateInternshipEntry,
} from '../utils/internshipService';

export function useInternships(user) {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadInternships = useCallback(async () => {
    if (!user) {
      setInternships([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const data = await fetchInternshipsForUser(user);
      setInternships(data);
    } catch (err) {
      setError(err?.message || 'Failed to load internships.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadInternships();
  }, [loadInternships]);

  const addInternship = useCallback(
    async (payload) => {
      setSaving(true);
      try {
        await createInternshipEntry(payload, user);
        await loadInternships();
      } finally {
        setSaving(false);
      }
    },
    [user, loadInternships]
  );

  const editInternship = useCallback(
    async (id, payload) => {
      setSaving(true);
      try {
        await updateInternshipEntry(id, payload, user);
        await loadInternships();
      } finally {
        setSaving(false);
      }
    },
    [user, loadInternships]
  );

  const removeInternship = useCallback(
    async (id) => {
      setSaving(true);
      try {
        await deleteInternshipEntry(id, user);
        await loadInternships();
      } finally {
        setSaving(false);
      }
    },
    [user, loadInternships]
  );

  return {
    internships,
    loading,
    saving,
    error,
    addInternship,
    editInternship,
    removeInternship,
    refreshInternships: loadInternships,
  };
}
