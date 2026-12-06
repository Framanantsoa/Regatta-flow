import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true,
});

function extractErrorMessage(err, fallback = 'Something went wrong') {
  return err?.response?.data?.message || err?.message || fallback;
}

function extractFieldErrors(err) {
  const errors = err?.response?.data?.errors;
  return errors && typeof errors === 'object' ? errors : {};
}

export function useStages(initialFilters = null) {
  const [stages, setStages] = useState([]);
  const [stage, setStage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // 1. GET /api/stages
  const fetchStages = useCallback(async (params = {}) => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/api/stages', { params });
      const list = response.data?.data ?? response.data ?? [];
      setStages(Array.isArray(list) ? list : []);
      return list;
    } catch (err) {
      const message = extractErrorMessage(err, 'Failed to load stages');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // 2. GET /api/stages/:id
  const fetchStageById = useCallback(async (id) => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get(`/api/stages/${id}`);
      const item = response.data?.data ?? response.data ?? null;
      setStage(item);
      return item;
    } catch (err) {
      const message = extractErrorMessage(err, 'Failed to load stage details');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // 3. POST /api/stages
  const createStage = useCallback(async (payload) => {
    setSubmitting(true);
    setError('');
    setFieldErrors({});
    try {
      const response = await api.post('/api/stages', payload);
      const created = response.data?.data ?? response.data;
      setStages((prev) => [...prev, created]);
      return created;
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to create stage'));
      setFieldErrors(extractFieldErrors(err));
      throw err;
    } finally {
      setSubmitting(false);
    }
  }, []);

  // 4. PUT /api/stages/:id
  const updateStage = useCallback(async (id, payload) => {
    setSubmitting(true);
    setError('');
    setFieldErrors({});
    try {
      const response = await api.put(`/api/stages/${id}`, payload);
      const updated = response.data?.data ?? response.data;
      setStage(updated);
      setStages((prev) =>
        prev.map((item) => (item.stage_id === Number(id) ? updated : item))
      );
      return updated;
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to update stage'));
      setFieldErrors(extractFieldErrors(err));
      throw err;
    } finally {
      setSubmitting(false);
    }
  }, []);

  // 5. DELETE /api/stages/:id (soft delete)
  const deleteStage = useCallback(async (id) => {
    setSubmitting(true);
    setError('');
    try {
      await api.delete(`/api/stages/${id}`);
      setStages((prev) => prev.filter((item) => item.stage_id !== Number(id)));
      setStage((prev) => (prev?.stage_id === Number(id) ? null : prev));
      return true;
    } catch (err) {
      setError(extractErrorMessage(err, 'Failed to delete stage'));
      throw err;
    } finally {
      setSubmitting(false);
    }
  }, []);

  useEffect(() => {
    if (initialFilters !== null) {
      fetchStages(initialFilters).catch(() => {});
    }
  }, [fetchStages, initialFilters]);

  return {
    stages,
    stage,
    loading,
    submitting,
    error,
    fieldErrors,
    fetchStages,
    fetchStageById,
    createStage,
    updateStage,
    deleteStage,
  };
}

export default useStages;
