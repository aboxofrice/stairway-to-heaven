<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
</script>

<template>
  <div class="flex min-h-screen items-center justify-center">
    <div class="text-center">
      <h1 class="text-4xl font-bold text-gray-900 mb-4">
        Stairway to Heaven
      </h1>
      <p class="text-xl text-gray-600 mb-8">
        Your household inventory management system
      </p>
      <p class="text-gray-500 mb-8">
        Track your valuables and plan your estate with ease.
      </p>

      <div class="space-x-4">
        <template v-if="authStore.isAuthenticated">
          <RouterLink
            to="/dashboard"
            class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Go to Dashboard
          </RouterLink>
        </template>
        <template v-else>
          <RouterLink
            to="/login"
            class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
          >
            Sign In
          </RouterLink>
          <RouterLink
            to="/register"
            class="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            Create Account
          </RouterLink>
        </template>
      </div>
    </div>
  </div>
</template>
