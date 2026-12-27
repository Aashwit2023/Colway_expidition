import { useState, useEffect } from 'react';
import { API_ORIGIN } from '../api/api';

/**
 * Hook to retrieve all trek photos dynamically grouped by trek subfolders
 * (e.g. "Colway treks/Treks/kedarkantha")
 */
export default function useTreksMedia() {
  const [data, setData] = useState({
    general: [],
    byTrek: {},
    loading: true,
    error: null
  });

  useEffect(() => {
    let isMounted = true;

    fetch(`${API_ORIGIN}/api/media/treks`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch treks media');
        return res.json();
      })
      .then((json) => {
        if (isMounted) {
          setData({
            general: json.general || [],
            byTrek: json.byTrek || {},
            loading: false,
            error: null
          });
        }
      })
      .catch((err) => {
        if (isMounted) {
          console.warn('Treks media fetch error:', err.message);
          setData((prev) => ({ ...prev, loading: false, error: err.message }));
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return data;
}
