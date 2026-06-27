import { useState, useEffect } from 'react';
import { menuService } from '../services/api';

const LIMIT = 6;

const useMenuPagination = (category) => {
  const [items, setItems]   = useState([]);
  const [page, setPage]     = useState(1);
  const [total, setTotal]   = useState(0);
  const [pages, setPages]   = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState(null);

  // Reset to page 1 when category changes
  useEffect(() => {
    setPage(1);
  }, [category]);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = { page, limit: LIMIT };
        if (category !== 'All') params.category = category;
        const res = await menuService.getAll(params);
        setItems(res.data);
        setTotal(res.total);
        setPages(res.pages);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [page, category]);

  return { items, loading, error, page, pages, total, setPage };
};

export default useMenuPagination;
