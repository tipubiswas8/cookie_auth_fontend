import { defineStore } from 'pinia';
import axios from 'axios';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as null | Record<string, unknown>,
    isAuthenticated: false,
  }),
  actions: {
    setUser(user: Record<string, unknown>) {
      this.user = user;
      this.isAuthenticated = true;
    },
    clearUser() {
      this.user = null;
      this.isAuthenticated = false;
    },
    async checkAuth() {
      try {
        const response = await axios.get('/user', { withCredentials: true });
        this.setUser(response.data);
        return true;
      } catch (error) {
        console.error(error);
        this.clearUser();
        return false;
      }
    }
  },
});
