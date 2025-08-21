<template>
  <div>
    <router-link to="/" class="m5">Home</router-link>
    <router-link to="/dashboard">Dashboard</router-link>
    <div v-if="authStore.isAuthenticated">
      Welcome, {{ authStore.user?.name || 'Guest' }}!
    </div>
    <h1>Users List</h1>

    <div v-if="loading">Loading...</div>
    <div v-else>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useAuthStore } from '@/stores/auth';
const authStore = useAuthStore();

type User = {
  id: string | number,
  name: string,
  email: string
}

const users = ref<User[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    // await authStore.checkAuth();
    const response = await axios.get('/all-users');
    users.value = response.data;
  } catch (error) {
    console.error('Failed to fetch users:', error);

  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.m5 {
  margin: 5px;
}
</style>
