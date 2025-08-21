<script setup lang="ts">
import { useAuthGlobals } from '@/composables/useAuthGlobals'

const { isAuthenticated, authUser } = useAuthGlobals()
</script>

<template>
  <div>
    <p v-if="isAuthenticated">Welcome, {{ authUser?.name }}</p>
    <p v-else>Please login</p>
  </div>
</template>
