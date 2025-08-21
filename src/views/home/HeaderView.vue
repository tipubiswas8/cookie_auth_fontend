<template>
  <div class="main-div">
    <router-link to="/" class="m5">Home</router-link>

    <div v-if="authStore.isAuthenticated">
      <router-link to="/dashboard" class="m5">Dashboard</router-link>
      <router-link to="/users">Users</router-link>
      <router-link to="/show-auth-user" class="m5">Auth User</router-link>
      <button class="m5" @click="logout">Logout</button>
    </div>

    <div v-else>
      <router-link class="m5 d-ib" to="/login">Login</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';

const authStore = useAuthStore();
// Run checkAuth() on component mount
// onMounted(() => {
//   authStore.checkAuth();
// });

const router = useRouter();

async function logout() {
  try {
    const response = await axios.post('/logout', {}, { withCredentials: true });

    if (response.status === 200) {
      authStore.clearUser();
      alert('Logout successfully!')
    }
  } catch (error) {
    console.error('Logout failed', error);
  }
}
</script>

<style scoped>
.main-div {
  display: flex;
  align-items: end;
  justify-content: end;
  gap: 8px;
  background-color: antiquewhite;
}

.m5 {
  margin: 5px;
}

.d-ib {
  display: inline-block;
}
</style>
