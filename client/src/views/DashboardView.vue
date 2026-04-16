<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import AppLayout from '@/components/AppLayout.vue';
import { useAuthStore } from '@/stores/auth';
import { useItemsStore } from '@/stores/items';
import { useCategoriesStore } from '@/stores/categories';
import { useBeneficiariesStore } from '@/stores/beneficiaries';
import { exportService } from '@/services/export.service';

const authStore = useAuthStore();
const itemsStore = useItemsStore();
const categoriesStore = useCategoriesStore();
const beneficiariesStore = useBeneficiariesStore();

const exporting = ref(false);
const exportError = ref<string | null>(null);

const totalValue = computed(() => {
  return itemsStore.items.reduce((sum, item) => sum + (Number(item.estimatedValue) || 0), 0);
});

const itemsWithBeneficiary = computed(() => {
  return itemsStore.items.filter((item) => item.beneficiaryId).length;
});

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

async function handleExport() {
  exporting.value = true;
  exportError.value = null;
  try {
    await exportService.downloadCSV();
  } catch (e) {
    exportError.value = e instanceof Error ? e.message : 'Failed to export';
  } finally {
    exporting.value = false;
  }
}

onMounted(async () => {
  await Promise.all([
    itemsStore.fetchItems(),
    categoriesStore.fetchCategories(),
    beneficiariesStore.fetchBeneficiaries(),
  ]);
});
</script>

<template>
  <AppLayout>
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900">Welcome, {{ authStore.user?.name }}!</h1>
      <p class="text-gray-600">Here's an overview of your inventory.</p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="text-3xl font-bold text-indigo-600">{{ itemsStore.items.length }}</div>
        <div class="text-gray-500">Total Items</div>
      </div>
      <div class="bg-white rounded-lg shadow p-6">
        <div class="text-3xl font-bold text-green-600">{{ formatCurrency(totalValue) }}</div>
        <div class="text-gray-500">Total Value</div>
      </div>
      <div class="bg-white rounded-lg shadow p-6">
        <div class="text-3xl font-bold text-blue-600">{{ beneficiariesStore.beneficiaries.length }}</div>
        <div class="text-gray-500">Beneficiaries</div>
      </div>
      <div class="bg-white rounded-lg shadow p-6">
        <div class="text-3xl font-bold text-purple-600">{{ itemsWithBeneficiary }}</div>
        <div class="text-gray-500">Items Assigned</div>
      </div>
    </div>

    <!-- Export error -->
    <div v-if="exportError" class="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-6">
      {{ exportError }}
    </div>

    <!-- Quick actions -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <RouterLink
        to="/items/new"
        class="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
      >
        <h3 class="font-semibold text-gray-900 mb-2">Add New Item</h3>
        <p class="text-gray-500 text-sm">Track a new valuable item in your inventory</p>
      </RouterLink>
      <RouterLink
        to="/beneficiaries"
        class="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
      >
        <h3 class="font-semibold text-gray-900 mb-2">Manage Beneficiaries</h3>
        <p class="text-gray-500 text-sm">Add or edit people who will inherit your items</p>
      </RouterLink>
      <RouterLink
        to="/items"
        class="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow"
      >
        <h3 class="font-semibold text-gray-900 mb-2">View All Items</h3>
        <p class="text-gray-500 text-sm">Browse and manage your complete inventory</p>
      </RouterLink>
      <button
        @click="handleExport"
        :disabled="exporting || itemsStore.items.length === 0"
        class="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow text-left disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <h3 class="font-semibold text-gray-900 mb-2">
          {{ exporting ? 'Exporting...' : 'Export to CSV' }}
        </h3>
        <p class="text-gray-500 text-sm">Download your inventory as a spreadsheet</p>
      </button>
    </div>

    <!-- Recent items -->
    <div class="bg-white rounded-lg shadow">
      <div class="p-6 border-b">
        <div class="flex justify-between items-center">
          <h2 class="text-lg font-semibold text-gray-900">Recent Items</h2>
          <RouterLink to="/items" class="text-indigo-600 hover:text-indigo-500 text-sm">
            View all
          </RouterLink>
        </div>
      </div>
      <div v-if="itemsStore.items.length === 0" class="p-6 text-center text-gray-500">
        No items yet. <RouterLink to="/items/new" class="text-indigo-600 hover:text-indigo-500">Add your first item</RouterLink>
      </div>
      <div v-else class="divide-y">
        <div
          v-for="item in itemsStore.items.slice(0, 5)"
          :key="item.id"
          class="p-4 hover:bg-gray-50"
        >
          <RouterLink :to="`/items/${item.id}`" class="flex justify-between items-center">
            <div>
              <h3 class="font-medium text-gray-900">{{ item.name }}</h3>
              <p class="text-sm text-gray-500">
                {{ item.category?.name || 'Uncategorized' }}
                <span v-if="item.beneficiary"> · → {{ item.beneficiary.name }}</span>
              </p>
            </div>
            <span class="text-gray-600">{{ formatCurrency(Number(item.estimatedValue) || 0) }}</span>
          </RouterLink>
        </div>
      </div>
    </div>
  </AppLayout>
</template>
