import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

export function useAuthGlobals() {
  const authStore = useAuthStore()

  return {
    isAuthenticated: computed(() => authStore.isAuthenticated),
    authUser: computed(() => authStore.user),
  }
}
