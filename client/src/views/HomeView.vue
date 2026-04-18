<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();
</script>

<template>
  <div class="flex min-h-screen items-center justify-center px-4">
    <div class="text-center max-w-2xl">
      <h1 class="text-5xl sm:text-6xl font-black text-gray-900 tracking-tight mb-4">
        Stairway to <span class="text-indigo-600">Heaven</span>
      </h1>
      <p class="text-xl text-gray-700 mb-3">
        Your household inventory management system
      </p>
      <p class="text-base text-gray-500 mb-10">
        Track your valuables and plan your estate with ease.
      </p>

      <div class="flex flex-wrap gap-3 justify-center">
        <template v-if="authStore.isAuthenticated">
          <RouterLink
            to="/dashboard"
            class="inline-flex items-center px-6 py-3 text-base font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 shadow-card-hover transition-colors"
          >
            Go to Dashboard
          </RouterLink>
        </template>
        <template v-else>
          <RouterLink
            to="/register"
            class="inline-flex items-center px-6 py-3 text-base font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 shadow-card-hover transition-colors"
          >
            Get started — it's free
          </RouterLink>
          <RouterLink
            to="/login"
            class="inline-flex items-center px-6 py-3 text-base font-semibold rounded-lg text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
          >
            Sign in
          </RouterLink>
        </template>
      </div>
    </div>
  </div>
</template>
