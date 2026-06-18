import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Let the calling code handle 401s. AuthContext.getProfile() .catch()
    // will clear stale credentials and set user = null, which causes
    // AdminRoute / ProtectedRoute to redirect via React Router.
    // This avoids wiping localStorage or doing a hard window.location
    // redirect before React state can update.
    return Promise.reject(error);
  }
);

export default api;