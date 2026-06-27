import { useState, useEffect, useRef } from 'react';
import { orderService } from '../services/api';

export const useOrder = (orderId) => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);

  const fetchOrder = async () => {
    if (!orderId) return;
    try {
      const response = await orderService.getById(orderId);
      setOrder(response.data);
      setError(null);

      if (response.data.status === 'Delivered' || response.data.status === 'Cancelled') {
        clearInterval(intervalRef.current);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return;
    }

    fetchOrder();

    intervalRef.current = setInterval(fetchOrder, 5000);

    return () => clearInterval(intervalRef.current);
  }, [orderId]);

  return { order, loading, error, refetch: fetchOrder };
};
