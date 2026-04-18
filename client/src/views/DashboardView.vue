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
      <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Welcome, {{ authStore.user?.name }}</h1>
      <p class="text-gray-600 mt-1">Here's an overview of your inventory.</p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5">
        <div class="text-sm font-semibold text-gray-500 uppercase tracking-wide">Total Items</div>
        <div class="text-3xl font-bold text-gray-900 mt-2">{{ itemsStore.items.length }}</div>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5">
        <div class="text-sm font-semibold text-gray-500 uppercase tracking-wide">Total Value</div>
        <div class="text-3xl font-bold text-gray-900 mt-2">{{ formatCurrency(totalValue) }}</div>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5">
        <div class="text-sm font-semibold text-gray-500 uppercase tracking-wide">Beneficiaries</div>
        <div class="text-3xl font-bold text-gray-900 mt-2">{{ beneficiariesStore.beneficiaries.length }}</div>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 shadow-card p-5">
        <div class="text-sm font-semibold text-gray-500 uppercase tracking-wide">Items Assigned</div>
        <div class="text-3xl font-bold text-gray-900 mt-2">{{ itemsWithBeneficiary }}</div>
      </div>
    </div>

    <!-- Export error -->
    <div v-if="exportError" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
      {{ exportError }}
    </div>

    <!-- Quick actions -->
    <h2 class="text-lg font-bold text-gray-900 mb-3">Quick actions</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      <RouterLink
        to="/items/new"
        class="bg-white rounded-xl border border-gray-200 shadow-card p-5 hover:shadow-card-hover hover:border-indigo-200 transition-all group"
      >
        <h3 class="font-semibold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">Add New Item</h3>
        <p class="text-gray-600 text-sm">Track a new valuable item in your inventory</p>
      </RouterLink>
      <RouterLink
        to="/beneficiaries"
        class="bg-white rounded-xl border border-gray-200 shadow-card p-5 hover:shadow-card-hover hover:border-indigo-200 transition-all group"
      >
        <h3 class="font-semibold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">Manage Beneficiaries</h3>
        <p class="text-gray-600 text-sm">Add or edit people who will inherit your items</p>
      </RouterLink>
      <RouterLink
        to="/items"
        class="bg-white rounded-xl border border-gray-200 shadow-card p-5 hover:shadow-card-hover hover:border-indigo-200 transition-all group"
      >
        <h3 class="font-semibold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">View All Items</h3>
        <p class="text-gray-600 text-sm">Browse and manage your complete inventory</p>
      </RouterLink>
      <button
        @click="handleExport"
        :disabled="exporting || itemsStore.items.length === 0"
        class="bg-white rounded-xl border border-gray-200 shadow-card p-5 hover:shadow-card-hover hover:border-indigo-200 transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        <h3 class="font-semibold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">
          {{ exporting ? 'Exporting...' : 'Export to CSV' }}
        </h3>
        <p class="text-gray-600 text-sm">Download your inventory as a spreadsheet</p>
      </button>
    </div>

    <!-- Recent items -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h2 class="text-lg font-bold text-gray-900">Recent items</h2>
        <RouterLink to="/items" class="text-indigo-600 hover:text-indigo-700 text-sm font-semibold">
          View all →
        </RouterLink>
      </div>
      <div v-if="itemsStore.items.length === 0" class="p-10 text-center text-gray-500 text-sm">
        No items yet. <RouterLink to="/items/new" class="text-indigo-600 hover:text-indigo-700 font-semibold">Add your first item</RouterLink>
      </div>
      <div v-else class="divide-y divide-gray-100">
        <RouterLink
          v-for="item in itemsStore.items.slice(0, 5)"
          :key="item.id"
          :to="`/items/${item.id}`"
          class="flex justify-between items-center px-6 py-4 hover:bg-gray-50 transition-colors"
        >
          <div>
            <h3 class="font-semibold text-gray-900">{{ item.name }}</h3>
            <p class="text-sm text-gray-500 mt-0.5">
              {{ item.category?.name || 'Uncategorized' }}
              <span v-if="item.beneficiary"> · → {{ item.beneficiary.name }}</span>
            </p>
          </div>
          <span class="text-gray-900 font-semibold">{{ formatCurrency(Number(item.estimatedValue) || 0) }}</span>
        </RouterLink>
      </div>
    </div>
  </AppLayout>
</template>
