<template>
  <form @submit.prevent="submitForm">
    <div
      style="display: flex; align-items: center; justify-content: center; width: 100vw; height: 100vh; background-color: antiquewhite;">
      <div style="width: 50%; height: 75%; background-color: gray;">
        <div class="my-container">
          <div class="my-row">
            <!-- Name Field -->
            <label class="my-form-label" for="name">Name:</label>
            <input class="my-form-control" :class="{ 'my-text-danger': errors.name }" v-model="formData.name" id="name"
              type="text" @blur="validateField('name')" @input="validateField('name')" />
            <div v-if="errors.name" class="my-text-danger">{{ errors.name }}</div>

            <!-- Email Field -->
            <label class="my-form-label" for="email">Email:</label>
            <input class="my-form-control" :class="{ 'my-text-danger': errors.email }" v-model="formData.email"
              id="email" type="text" @blur="validateField('email')" @input="validateField('email')" />
            <div v-if="errors.email" class="my-text-danger">{{ errors.email }}</div>

            <!-- Password Field -->
            <label class="my-form-label" for="password">Password:</label>
            <input class="my-form-control" :class="{ 'my-text-danger': errors.password }" v-model="formData.password"
              id="password" type="text" @blur="validateField('password')" @input="validateField('password')" />
            <div v-if="errors.password" class="my-text-danger">{{ errors.password }}</div>
          </div>
          <!-- Buttons -->
          <div class="my-row my-mt-5">
            <div class="my-col-12" style="display: flex; align-items: center; justify-content: center; gap: 10px;">
              <button class="my-btn my-btn-info" type="submit">
                Submit
              </button>
              <button class="my-btn my-btn-warning" type="button" v-on:click="clear">
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();


async function submitForm() {
  if (validateForm()) {
    const authStore = useAuthStore();
    try {
      const response = await axios.post('/login', formData.value, {
        withCredentials: true
      });
      // Store user data in Pinia
      authStore.setUser(response.data.data);
      // Redirect to dashboard
      router.push({ name: 'dashboard' });
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  }
}

interface UserInfo {
  name: string;
  email: string;
  password: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
}

const formData = ref<UserInfo>({
  name: '',
  email: '',
  password: ''
});

const errors = ref<FormErrors>({});

function validateField(field: keyof UserInfo) {
  switch (field) {
    case 'name':
      if (!formData.value.name.trim()) {
        errors.value.name = 'Name is required';
      } else if (formData.value.name.length < 2) {
        errors.value.name = 'Name must be at least 2 characters';
      } else {
        delete errors.value.name;
      }
      break;

    case 'email':
      if (!formData.value.email.trim()) {
        errors.value.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
        errors.value.email = 'Please enter a valid email address';
      } else {
        delete errors.value.email;
      }
      break;

    case 'password':
      if (!formData.value.password.trim()) {
        errors.value.password = 'Password is required';
      } else if (formData.value.password.length < 4) {
        errors.value.password = 'Password must be at least 4 characters';
      } else {
        delete errors.value.password;
      }
      break;
  }
}

function validateForm(): boolean {
  validateField('name');
  validateField('email');
  validateField('password');
  return Object.keys(errors.value).length === 0;
}

function clear() {
  formData.value = {
    name: '',
    email: '',
    password: '',
  };
  errors.value = {};
}
</script>
