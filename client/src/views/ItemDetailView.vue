<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import AppLayout from '@/components/AppLayout.vue';
import PhotoUpload from '@/components/PhotoUpload.vue';
import { useItemsStore } from '@/stores/items';
import type { ItemPhoto } from '@/types';

const router = useRouter();
const route = useRoute();
const itemsStore = useItemsStore();

function formatCurrency(value: number | undefined) {
  if (!value) return '-';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

function formatDate(date: string | undefined) {
  if (!date) return '-';
  return new Date(date).toLocaleDateString();
}

async function handleDelete() {
  if (confirm('Are you sure you want to delete this item?')) {
    const success = await itemsStore.deleteItem(route.params.id as string);
    if (success) {
      router.push('/items');
    }
  }
}

function handlePhotosUpdate(photos: ItemPhoto[]) {
  if (itemsStore.currentItem) {
    itemsStore.currentItem.photos = photos;
  }
}

onMounted(() => {
  itemsStore.fetchItem(route.params.id as string);
});
</script>

<template>
  <AppLayout>
    <div class="max-w-3xl mx-auto">
    <div class="mb-6">
      <RouterLink to="/items" class="text-indigo-600 hover:text-indigo-700 text-sm font-semibold">
        ← Back to items
      </RouterLink>
    </div>

    <div v-if="itemsStore.loading" class="text-center py-12">
      <p class="text-gray-500">Loading item...</p>
    </div>

    <div v-else-if="!itemsStore.currentItem" class="text-center py-12 bg-white rounded-xl border border-gray-200 shadow-card">
      <p class="text-gray-500">Item not found</p>
    </div>

    <div v-else class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
      <!-- Header -->
      <div class="p-6 border-b border-gray-200">
        <div class="flex justify-between items-start gap-4 flex-wrap">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 tracking-tight">{{ itemsStore.currentItem.name }}</h1>
            <div class="flex gap-2 mt-3">
              <span v-if="itemsStore.currentItem.category" class="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">
                {{ itemsStore.currentItem.category.name }}
              </span>
              <span v-if="itemsStore.currentItem.condition" class="text-xs font-semibold bg-green-50 text-green-700 px-2.5 py-1 rounded-full">
                {{ itemsStore.currentItem.condition }}
              </span>
            </div>
          </div>
          <div class="flex gap-2">
            <RouterLink
              :to="`/items/${itemsStore.currentItem.id}/edit`"
              class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
              Edit
            </RouterLink>
            <button
              @click="handleDelete"
              class="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-50 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="p-6">
        <!-- Description -->
        <div v-if="itemsStore.currentItem.description" class="mb-6">
          <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Description</h2>
          <p class="text-gray-900">{{ itemsStore.currentItem.description }}</p>
        </div>

        <!-- Details grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div>
            <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Estimated Value</h2>
            <p class="text-gray-900 text-lg font-semibold">
              {{ formatCurrency(Number(itemsStore.currentItem.estimatedValue)) }}
            </p>
          </div>

          <div>
            <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Purchase Date</h2>
            <p class="text-gray-900">{{ formatDate(itemsStore.currentItem.purchaseDate) }}</p>
          </div>

          <div>
            <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Location</h2>
            <p class="text-gray-900">{{ itemsStore.currentItem.location || '-' }}</p>
          </div>

          <div>
            <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Serial Number</h2>
            <p class="text-gray-900 font-mono">{{ itemsStore.currentItem.serialNumber || '-' }}</p>
          </div>

          <div>
            <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Beneficiary</h2>
            <p v-if="itemsStore.currentItem.beneficiary" class="text-indigo-600">
              {{ itemsStore.currentItem.beneficiary.name }}
              <span v-if="itemsStore.currentItem.beneficiary.relationship" class="text-gray-500">
                ({{ itemsStore.currentItem.beneficiary.relationship }})
              </span>
            </p>
            <p v-else class="text-gray-400">Not assigned</p>
          </div>
        </div>

        <!-- Notes -->
        <div v-if="itemsStore.currentItem.notes" class="mt-6 pt-6 border-t border-gray-100">
          <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Notes</h2>
          <p class="text-gray-900 whitespace-pre-wrap">{{ itemsStore.currentItem.notes }}</p>
        </div>

        <!-- Photos -->
        <div class="mt-6 pt-6 border-t border-gray-100">
          <h2 class="text-sm font-medium text-gray-500 mb-4">Photos</h2>
          <PhotoUpload
            :item-id="itemsStore.currentItem.id"
            :photos="itemsStore.currentItem.photos"
            @update="handlePhotosUpdate"
          />
        </div>
      </div>
    </div>
    </div>
  </AppLayout>
</template>
