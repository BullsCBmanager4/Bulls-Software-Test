import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  timeout: 10000
});

let isRefreshing = false;
let queue = [];

const flushQueue = (token) => {
  queue.forEach((cb) => cb(token));
  queue = [];
};

API.interceptors.request.use((config) => {
  const auth = useAuthStore();
  if (auth.accessToken) {
    config.headers.Authorization = `Bearer ${auth.accessToken}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const auth = useAuthStore();
    const original = error.config;
    const message = error.response?.data?.message || 'Unexpected network error';

    if (error.response?.status === 401 && !original._retry && auth.refreshToken) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve) => {
          queue.push((token) => {
            original.headers.Authorization = `Bearer ${token}`;
            resolve(API(original));
          });
        });
      }

      isRefreshing = true;
      try {
        const token = await auth.refresh();
        flushQueue(token);
        original.headers.Authorization = `Bearer ${token}`;
        return API(original);
      } catch (refreshErr) {
        auth.clearAuth();
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(new Error(message));
  }
);

export default API;
