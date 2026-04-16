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
      <RouterLink to="/items" class="text-indigo-600 hover:text-indigo-500 text-sm">
        ← Back to Items
      </RouterLink>
    </div>

    <div v-if="itemsStore.loading" class="text-center py-12">
      <p class="text-gray-500">Loading item...</p>
    </div>

    <div v-else-if="!itemsStore.currentItem" class="text-center py-12 bg-white rounded-lg shadow">
      <p class="text-gray-500">Item not found</p>
    </div>

    <div v-else class="bg-white rounded-lg shadow">
      <!-- Header -->
      <div class="p-6 border-b">
        <div class="flex justify-between items-start">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ itemsStore.currentItem.name }}</h1>
            <div class="flex gap-2 mt-2">
              <span v-if="itemsStore.currentItem.category" class="text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded">
                {{ itemsStore.currentItem.category.name }}
              </span>
              <span v-if="itemsStore.currentItem.condition" class="text-sm bg-blue-100 text-blue-600 px-2 py-1 rounded">
                {{ itemsStore.currentItem.condition }}
              </span>
            </div>
          </div>
          <div class="flex gap-2">
            <RouterLink
              :to="`/items/${itemsStore.currentItem.id}/edit`"
              class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Edit
            </RouterLink>
            <button
              @click="handleDelete"
              class="px-4 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50"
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
          <h2 class="text-sm font-medium text-gray-500 mb-1">Description</h2>
          <p class="text-gray-900">{{ itemsStore.currentItem.description }}</p>
        </div>

        <!-- Details grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div>
            <h2 class="text-sm font-medium text-gray-500 mb-1">Estimated Value</h2>
            <p class="text-gray-900 text-lg font-semibold">
              {{ formatCurrency(Number(itemsStore.currentItem.estimatedValue)) }}
            </p>
          </div>

          <div>
            <h2 class="text-sm font-medium text-gray-500 mb-1">Purchase Date</h2>
            <p class="text-gray-900">{{ formatDate(itemsStore.currentItem.purchaseDate) }}</p>
          </div>

          <div>
            <h2 class="text-sm font-medium text-gray-500 mb-1">Location</h2>
            <p class="text-gray-900">{{ itemsStore.currentItem.location || '-' }}</p>
          </div>

          <div>
            <h2 class="text-sm font-medium text-gray-500 mb-1">Serial Number</h2>
            <p class="text-gray-900 font-mono">{{ itemsStore.currentItem.serialNumber || '-' }}</p>
          </div>

          <div>
            <h2 class="text-sm font-medium text-gray-500 mb-1">Beneficiary</h2>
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
        <div v-if="itemsStore.currentItem.notes" class="mt-6 pt-6 border-t">
          <h2 class="text-sm font-medium text-gray-500 mb-1">Notes</h2>
          <p class="text-gray-900 whitespace-pre-wrap">{{ itemsStore.currentItem.notes }}</p>
        </div>

        <!-- Photos -->
        <div class="mt-6 pt-6 border-t">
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
