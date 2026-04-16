<script setup lang="ts">
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

function handleLogout() {
  authStore.logout();
  router.push('/login');
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-8">
            <RouterLink to="/dashboard" class="text-xl font-bold text-gray-900">
              Stairway to Heaven
            </RouterLink>
            <nav class="hidden md:flex gap-6">
              <RouterLink
                to="/items"
                class="text-gray-600 hover:text-gray-900"
                active-class="text-indigo-600 font-medium"
              >
                Items
              </RouterLink>
              <RouterLink
                to="/categories"
                class="text-gray-600 hover:text-gray-900"
                active-class="text-indigo-600 font-medium"
              >
                Categories
              </RouterLink>
              <RouterLink
                to="/beneficiaries"
                class="text-gray-600 hover:text-gray-900"
                active-class="text-indigo-600 font-medium"
              >
                Beneficiaries
              </RouterLink>
            </nav>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-gray-600 text-sm">{{ authStore.user?.name }}</span>
            <button
              @click="handleLogout"
              class="text-sm text-gray-500 hover:text-gray-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <slot></slot>
    </main>
  </div>
</template>
