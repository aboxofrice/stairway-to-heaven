<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import AppLayout from '@/components/AppLayout.vue';
import { useItemsStore } from '@/stores/items';
import { useCategoriesStore } from '@/stores/categories';
import { useBeneficiariesStore } from '@/stores/beneficiaries';
import { exportService } from '@/services/export.service';

const router = useRouter();
const itemsStore = useItemsStore();
const categoriesStore = useCategoriesStore();
const beneficiariesStore = useBeneficiariesStore();

const searchQuery = ref('');
const selectedCategory = ref('');
const selectedBeneficiary = ref('');
const exporting = ref(false);

const filteredItems = computed(() => {
  return itemsStore.items;
});

const totalValue = computed(() => {
  return itemsStore.items.reduce((sum, item) => sum + (Number(item.estimatedValue) || 0), 0);
});

async function loadData() {
  await Promise.all([
    itemsStore.fetchItems({
      search: searchQuery.value || undefined,
      categoryId: selectedCategory.value || undefined,
      beneficiaryId: selectedBeneficiary.value || undefined,
    }),
    categoriesStore.fetchCategories(),
    beneficiariesStore.fetchBeneficiaries(),
  ]);
}

async function applyFilters() {
  await itemsStore.fetchItems({
    search: searchQuery.value || undefined,
    categoryId: selectedCategory.value || undefined,
    beneficiaryId: selectedBeneficiary.value || undefined,
  });
}

async function handleDelete(id: string) {
  if (confirm('Are you sure you want to delete this item?')) {
    await itemsStore.deleteItem(id);
  }
}

function formatCurrency(value: number | undefined) {
  if (!value) return '-';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

async function handleExport() {
  exporting.value = true;
  try {
    await exportService.downloadCSV();
  } catch (e) {
    console.error('Export failed:', e);
  } finally {
    exporting.value = false;
  }
}

onMounted(loadData);
</script>

<template>
  <AppLayout>
    <!-- Header -->
    <div class="mb-6 flex flex-wrap justify-between items-center gap-4">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Items</h1>
        <p class="text-gray-600 mt-1">{{ itemsStore.items.length }} items · Total value {{ formatCurrency(totalValue) }}</p>
      </div>
      <div class="flex gap-3">
        <button
          @click="handleExport"
          :disabled="exporting || itemsStore.items.length === 0"
          class="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-semibold rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          {{ exporting ? 'Exporting...' : 'Export CSV' }}
        </button>
        <RouterLink
          to="/items/new"
          class="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
        >
          + Add item
        </RouterLink>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-card p-4 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Search</label>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search items..."
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            @input="applyFilters"
          />
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Category</label>
          <select
            v-model="selectedCategory"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm bg-white"
            @change="applyFilters"
          >
            <option value="">All categories</option>
            <option v-for="cat in categoriesStore.categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Beneficiary</label>
          <select
            v-model="selectedBeneficiary"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm bg-white"
            @change="applyFilters"
          >
            <option value="">All beneficiaries</option>
            <option v-for="ben in beneficiariesStore.beneficiaries" :key="ben.id" :value="ben.id">
              {{ ben.name }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="itemsStore.loading" class="text-center py-12">
      <p class="text-gray-500">Loading items...</p>
    </div>

    <!-- Empty state -->
    <div v-else-if="filteredItems.length === 0" class="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-card">
      <p class="text-gray-700 font-semibold mb-2">No items found</p>
      <RouterLink
        to="/items/new"
        class="text-indigo-600 hover:text-indigo-700 font-semibold text-sm"
      >
        Add your first item →
      </RouterLink>
    </div>

    <!-- Items grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="item in filteredItems"
        :key="item.id"
        class="bg-white rounded-xl border border-gray-200 shadow-card hover:shadow-card-hover hover:border-indigo-200 transition-all cursor-pointer overflow-hidden group"
        @click="router.push(`/items/${item.id}`)"
      >
        <!-- Thumbnail -->
        <div v-if="item.photos && item.photos.length > 0" class="h-44 bg-gray-100 overflow-hidden">
          <img
            :src="item.photos[0].filePath"
            :alt="item.name"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div v-else class="h-44 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
          <svg class="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div class="p-4">
          <div class="flex justify-between items-start mb-2 gap-2">
            <h3 class="font-semibold text-gray-900 truncate">{{ item.name }}</h3>
            <span v-if="item.category" class="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full whitespace-nowrap">
              {{ item.category.name }}
            </span>
          </div>
          <p v-if="item.description" class="text-sm text-gray-500 mb-3 line-clamp-2">
            {{ item.description }}
          </p>
          <div class="flex justify-between items-center text-sm">
            <span class="text-gray-900 font-semibold">{{ formatCurrency(Number(item.estimatedValue)) }}</span>
            <span v-if="item.beneficiary" class="text-indigo-600 font-medium text-xs">
              → {{ item.beneficiary.name }}
            </span>
          </div>
          <div class="mt-3 pt-3 border-t border-gray-100 flex justify-end gap-3">
            <button
              @click.stop="router.push(`/items/${item.id}/edit`)"
              class="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors"
            >
              Edit
            </button>
            <button
              @click.stop="handleDelete(item.id)"
              class="text-sm font-semibold text-gray-600 hover:text-red-600 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>
