import { defineStore } from 'pinia';
import API from '../api/client';

const ACCESS_KEY = 'bulls_access_token';
const REFRESH_KEY = 'bulls_refresh_token';
const USER_KEY = 'bulls_user';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: localStorage.getItem(ACCESS_KEY) || '',
    refreshToken: localStorage.getItem(REFRESH_KEY) || '',
    user: JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  }),
  getters: {
    isAuthenticated: (state) => !!state.accessToken,
    isAdmin: (state) => state.user?.role === 'admin'
  },
  actions: {
    persist() {
      localStorage.setItem(ACCESS_KEY, this.accessToken || '');
      localStorage.setItem(REFRESH_KEY, this.refreshToken || '');
      localStorage.setItem(USER_KEY, JSON.stringify(this.user || null));
    },
    setAuth(data) {
      this.accessToken = data.accessToken;
      this.refreshToken = data.refreshToken;
      this.user = data.user;
      this.persist();
    },
    clearAuth() {
      this.accessToken = '';
      this.refreshToken = '';
      this.user = null;
      this.persist();
    },
    async refresh() {
      if (!this.refreshToken) throw new Error('No refresh token');
      const { data } = await API.post('/auth/refresh', { refreshToken: this.refreshToken });
      this.setAuth(data.data);
      return this.accessToken;
    },
    async logout() {
      try {
        if (this.refreshToken) {
          await API.post('/auth/logout', { refreshToken: this.refreshToken });
        }
      } finally {
        this.clearAuth();
      }
    }
  }
});
