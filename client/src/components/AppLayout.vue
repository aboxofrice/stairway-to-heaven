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
  <div class="min-h-screen">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center gap-10">
            <RouterLink to="/dashboard" class="text-xl font-bold text-indigo-600 tracking-tight">
              Stairway to Heaven
            </RouterLink>
            <nav class="hidden md:flex gap-1">
              <RouterLink
                to="/items"
                class="px-3 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 rounded-md hover:bg-gray-50 transition-colors"
                active-class="!text-indigo-600 !bg-indigo-50"
              >
                Items
              </RouterLink>
              <RouterLink
                to="/categories"
                class="px-3 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 rounded-md hover:bg-gray-50 transition-colors"
                active-class="!text-indigo-600 !bg-indigo-50"
              >
                Categories
              </RouterLink>
              <RouterLink
                to="/beneficiaries"
                class="px-3 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 rounded-md hover:bg-gray-50 transition-colors"
                active-class="!text-indigo-600 !bg-indigo-50"
              >
                Beneficiaries
              </RouterLink>
            </nav>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-gray-700 text-sm font-medium hidden sm:inline">{{ authStore.user?.name }}</span>
            <button
              @click="handleLogout"
              class="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <slot></slot>
    </main>
  </div>
</template>
