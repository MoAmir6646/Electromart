import api from './api';

export const getUserProfile = () => api.get('/users/profile');
export const updateUserProfile = (data) => api.put('/users/profile', data);
export const getAllUsers = (params) => api.get('/users', { params });
export const getUserById = (id) => api.get(`/users/${id}`);
export const deleteUser = (id) => api.delete(`/users/${id}`);
export const updateUserRole = (id, role) => api.put(`/users/${id}/role`, { role });
export const addAddress = (data) => api.post('/users/addresses', data);
export const updateAddress = (id, data) => api.put(`/users/addresses/${id}`, data);
export const deleteAddress = (id) => api.delete(`/users/addresses/${id}`);