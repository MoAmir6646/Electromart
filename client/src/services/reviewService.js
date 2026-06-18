import api from './api';

export const getReviews = (productId) => api.get(`/reviews/${productId}`);
export const addReview = (productId, data) => api.post(`/reviews/${productId}`, data);
export const updateReview = (reviewId, data) => api.put(`/reviews/${reviewId}`, data);
export const deleteReview = (reviewId) => api.delete(`/reviews/${reviewId}`);