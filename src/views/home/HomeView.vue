<script setup lang="ts">
import HeaderView from './HeaderView.vue';
import { useAuthStore } from '@/stores/auth';
import { onMounted } from 'vue';

const authStore = useAuthStore();
// Run checkAuth() on component mount
// onMounted(() => {
//   authStore.checkAuth();
// });
</script>

<template>
  <main>
    <header-view />
    <div v-if="authStore.isAuthenticated">
      Welcome, {{ authStore.user?.name || 'Guest' }}!
    </div>
    <router-view />
  </main>
</template>
