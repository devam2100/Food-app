import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.errors?.[0]?.msg ||
      error.message ||
      'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export const menuService = {
  getAll: (params = {}) => api.get('/menu', { params }),
  getById: (id) => api.get(`/menu/${id}`),
  create: (data) => api.post('/menu', data),
  update: (id, data) => api.put(`/menu/${id}`, data),
  remove: (id) => api.delete(`/menu/${id}`),
};

export const orderService = {
  place: (orderData) => api.post('/orders', orderData),
  getById: (orderId) => api.get(`/orders/${orderId}`),
  getAll: (params = {}) => api.get('/orders', { params }),
  updateStatus: (orderId, status, message) =>
    api.put(`/orders/${orderId}/status`, { status, message }),
};

export default api;
