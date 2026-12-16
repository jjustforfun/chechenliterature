import { useEffect, useState } from 'react';
import { loadWork } from '@/data/catalog';

export function useWork(genre, id) {
  // Full texts are lazy-loaded (code-split) so catalog pages stay light.
  const [work, setWork] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let alive = true;
    setIsLoading(true);
    setLoadError(false);
    loadWork(genre, id)
      .then((record) => {
        if (!alive) return;
        setWork(record);
        setIsLoading(false);
      })
      .catch(() => {
        if (!alive) return;
        setWork(null);
        setLoadError(true);
        setIsLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [genre, id]);

  return { work, isLoading, loadError };
}
