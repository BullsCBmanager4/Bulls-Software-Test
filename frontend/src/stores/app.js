import { defineStore } from 'pinia';

export const useAppStore = defineStore('app', {
  state: () => ({
    user: null,
    loading: false,
    error: null
  }),
  actions: {
    setUser(user) {
      this.user = user;
    },
    setLoading(status) {
      this.loading = status;
    },
    setError(message) {
      this.error = message;
    }
  }
});
