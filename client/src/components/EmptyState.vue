<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
  actionText?: string;
  actionTo?: string;
}>();
</script>

<template>
  <div class="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-card">
    <svg
      class="mx-auto h-12 w-12 text-gray-300"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="1.5"
        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
      />
    </svg>
    <h3 class="mt-4 text-lg font-bold text-gray-900">{{ title }}</h3>
    <p v-if="description" class="mt-1 text-sm text-gray-500">{{ description }}</p>
    <div v-if="actionText && actionTo" class="mt-6">
      <RouterLink
        :to="actionTo"
        class="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
      >
        {{ actionText }}
      </RouterLink>
    </div>
  </div>
</template>
