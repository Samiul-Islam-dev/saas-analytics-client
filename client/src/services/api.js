import axios from 'axios';

let store;

export const injectStore = (instance) => {
  store = instance;
};

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = store?.getState().auth.token ?? localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLogin = error.config?.url?.includes('/auth/login');
    if (error.response?.status === 401 && !isLogin) {
      store?.dispatch({ type: 'auth/logout' });
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  me: () => api.get('/auth/me'),
};

export const analyticsService = {
  get: (range) => api.get('/analytics', { params: { range } }),
};

export const paymentService = {
  init: () => api.post('/payment/init'),
};

export default api;
