import api from './api';

export const createOrder = (data) => api.post('/orders', data);
export const getOrders = () => api.get('/orders');
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const getAllOrders = (params) => api.get('/orders/admin', { params });
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status });