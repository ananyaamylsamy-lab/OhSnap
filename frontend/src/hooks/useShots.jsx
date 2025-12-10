import { useState, useEffect } from "react";
import * as api from "../utils/api";

export function useShots(filters = {}) {
  const [shots, setShots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Don't fetch if filters is null (user not loaded yet)
    if (filters === null) {
      setShots([]);
      setLoading(false);
      return;
    }

    const loadShots = async () => {
      try {
        setLoading(true);
        const data = await api.fetchShots(filters);
        setShots(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadShots();
  }, [filters?.userId]);

  const createShot = async (shotData) => {
    const response = await api.createShot(shotData);
    const data = await api.fetchShots(filters);
    setShots(data);
    return response;
  };

  const updateShot = async (id, updates) => {
    const response = await api.updateShot(id, updates);
    const data = await api.fetchShots(filters);
    setShots(data);
    return response;
  };

  const deleteShot = async (id) => {
    const response = await api.deleteShot(id);
    const data = await api.fetchShots(filters);
    setShots(data);
    return response;
  };

  const refresh = async () => {
    if (filters === null) return;
    try {
      setLoading(true);
      const data = await api.fetchShots(filters);
      setShots(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    shots,
    loading,
    error,
    createShot,
    updateShot,
    deleteShot,
    refresh,
  };
}
