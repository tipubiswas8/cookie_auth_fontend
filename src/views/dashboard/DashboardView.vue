<template>
  <div>Dashboard</div>
  <router-link to="/">Home</router-link>
  <br>
  <router-link to="/users">Users</router-link>
  <br>
  <div v-if="authStore.isAuthenticated">
    <button @click="logout">Logout</button>
  </div>
  <div v-else>
    <router-link to="/login">Login</router-link>
  </div>

  <div v-if="authStore.isAuthenticated">
    Welcome, {{ authStore.user?.name || 'Guest' }}!
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

// Run checkAuth() on component mount
// onMounted(() => {
//   authStore.checkAuth();
// });

async function logout() {
  try {
    const response = await axios.post('/logout', {}, { withCredentials: true });

    if (response.status === 200) {
      authStore.clearUser();
      await router.push('/');
    }
  } catch (error) {
    console.error('Logout failed', error);
  }
}
</script>
