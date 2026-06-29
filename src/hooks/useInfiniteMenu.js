import { useState, useEffect, useCallback, useRef } from 'react';
import { menuService } from '../services/api';

const LIMIT = 6;

const useInfiniteMenu = (category) => {
  const [items, setItems]     = useState([]);
  const [page, setPage]       = useState(1);
  const [total, setTotal]     = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  // Reset when category changes
  useEffect(() => {
    setItems([]);
    setPage(1);
    setHasMore(true);
    setError(null);
  }, [category]);

  useEffect(() => {
    let cancelled = false;
    const fetchPage = async () => {
      setLoading(true);
      try {
        const params = { page, limit: LIMIT };
        if (category !== 'All') params.category = category;
        const res = await menuService.getAll(params);
        if (cancelled) return;
        setItems(prev => page === 1 ? res.data : [...prev, ...res.data]);
        setTotal(res.total);
        setHasMore(page < res.pages);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchPage();
    return () => { cancelled = true; };
  }, [page, category]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) setPage(p => p + 1);
  }, [loading, hasMore]);

  return { items, loading, error, hasMore, total, loadMore };
};

export default useInfiniteMenu;
