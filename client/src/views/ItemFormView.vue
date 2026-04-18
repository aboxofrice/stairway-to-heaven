<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useItemsStore } from '@/stores/items';
import { useCategoriesStore } from '@/stores/categories';
import { useBeneficiariesStore } from '@/stores/beneficiaries';
import AppLayout from '@/components/AppLayout.vue';
import type { CreateItemRequest } from '@/types';

const router = useRouter();
const route = useRoute();
const itemsStore = useItemsStore();
const categoriesStore = useCategoriesStore();
const beneficiariesStore = useBeneficiariesStore();

const isEdit = computed(() => route.params.id && route.params.id !== 'new');
const pageTitle = computed(() => isEdit.value ? 'Edit Item' : 'Add Item');

const form = ref<CreateItemRequest>({
  name: '',
  description: '',
  categoryId: '',
  beneficiaryId: '',
  estimatedValue: undefined,
  purchaseDate: '',
  serialNumber: '',
  location: '',
  condition: '',
  notes: '',
});

const CONDITIONS = ['New', 'Like New', 'Good', 'Fair', 'Poor'];

async function loadData() {
  await Promise.all([
    categoriesStore.fetchCategories(),
    beneficiariesStore.fetchBeneficiaries(),
  ]);

  if (isEdit.value) {
    const item = await itemsStore.fetchItem(route.params.id as string);
    if (item) {
      form.value = {
        name: item.name,
        description: item.description || '',
        categoryId: item.categoryId || '',
        beneficiaryId: item.beneficiaryId || '',
        estimatedValue: item.estimatedValue ? Number(item.estimatedValue) : undefined,
        purchaseDate: item.purchaseDate ? item.purchaseDate.split('T')[0] : '',
        serialNumber: item.serialNumber || '',
        location: item.location || '',
        condition: item.condition || '',
        notes: item.notes || '',
      };
    }
  }
}

async function handleSubmit() {
  const data: CreateItemRequest = {
    ...form.value,
    categoryId: form.value.categoryId || undefined,
    beneficiaryId: form.value.beneficiaryId || undefined,
    estimatedValue: form.value.estimatedValue || undefined,
    purchaseDate: form.value.purchaseDate || undefined,
  };

  let result;
  if (isEdit.value) {
    result = await itemsStore.updateItem(route.params.id as string, data);
  } else {
    result = await itemsStore.createItem(data);
  }

  if (result) {
    router.push('/items');
  }
}

onMounted(loadData);
</script>

<template>
  <AppLayout>
    <div class="max-w-2xl mx-auto">
    <div class="mb-6">
      <RouterLink to="/items" class="text-indigo-600 hover:text-indigo-700 text-sm font-semibold">
        ← Back to items
      </RouterLink>
      <h1 class="text-3xl font-bold text-gray-900 tracking-tight mt-2">{{ pageTitle }}</h1>
    </div>

    <form @submit.prevent="handleSubmit" class="bg-white rounded-xl border border-gray-200 shadow-card p-6 space-y-6">
      <div v-if="itemsStore.error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
        {{ itemsStore.error }}
      </div>

      <!-- Name -->
      <div>
        <label for="name" class="block text-sm font-semibold text-gray-700 mb-1">
          Name <span class="text-red-500">*</span>
        </label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          required
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          placeholder="e.g., MacBook Pro 16-inch"
        />
      </div>

      <!-- Description -->
      <div>
        <label for="description" class="block text-sm font-semibold text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          v-model="form.description"
          rows="3"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          placeholder="Describe the item..."
        ></textarea>
      </div>

      <!-- Category & Beneficiary -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label for="category" class="block text-sm font-semibold text-gray-700 mb-1">
            Category
          </label>
          <select
            id="category"
            v-model="form.categoryId"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="">Select category</option>
            <option v-for="cat in categoriesStore.categories" :key="cat.id" :value="cat.id">
              {{ cat.name }}
            </option>
          </select>
        </div>
        <div>
          <label for="beneficiary" class="block text-sm font-semibold text-gray-700 mb-1">
            Beneficiary
          </label>
          <select
            id="beneficiary"
            v-model="form.beneficiaryId"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="">Select beneficiary</option>
            <option v-for="ben in beneficiariesStore.beneficiaries" :key="ben.id" :value="ben.id">
              {{ ben.name }}
            </option>
          </select>
        </div>
      </div>

      <!-- Value & Purchase Date -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label for="value" class="block text-sm font-semibold text-gray-700 mb-1">
            Estimated Value ($)
          </label>
          <input
            id="value"
            v-model.number="form.estimatedValue"
            type="number"
            min="0"
            step="0.01"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="0.00"
          />
        </div>
        <div>
          <label for="purchaseDate" class="block text-sm font-semibold text-gray-700 mb-1">
            Purchase Date
          </label>
          <input
            id="purchaseDate"
            v-model="form.purchaseDate"
            type="date"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          />
        </div>
      </div>

      <!-- Serial Number & Location -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label for="serialNumber" class="block text-sm font-semibold text-gray-700 mb-1">
            Serial Number
          </label>
          <input
            id="serialNumber"
            v-model="form.serialNumber"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="Enter serial number"
          />
        </div>
        <div>
          <label for="location" class="block text-sm font-semibold text-gray-700 mb-1">
            Location
          </label>
          <input
            id="location"
            v-model="form.location"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            placeholder="e.g., Living Room, Safe"
          />
        </div>
      </div>

      <!-- Condition -->
      <div>
        <label for="condition" class="block text-sm font-semibold text-gray-700 mb-1">
          Condition
        </label>
        <select
          id="condition"
          v-model="form.condition"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
        >
          <option value="">Select condition</option>
          <option v-for="cond in CONDITIONS" :key="cond" :value="cond">
            {{ cond }}
          </option>
        </select>
      </div>

      <!-- Notes -->
      <div>
        <label for="notes" class="block text-sm font-semibold text-gray-700 mb-1">
          Notes
        </label>
        <textarea
          id="notes"
          v-model="form.notes"
          rows="3"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          placeholder="Additional notes..."
        ></textarea>
      </div>

      <!-- Actions -->
      <div class="flex justify-end gap-3 pt-4 border-t border-gray-100">
        <RouterLink
          to="/items"
          class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors"
        >
          Cancel
        </RouterLink>
        <button
          type="submit"
          :disabled="itemsStore.loading"
          class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
        >
          {{ itemsStore.loading ? 'Saving...' : (isEdit ? 'Update item' : 'Create item') }}
        </button>
      </div>
    </form>
    </div>
  </AppLayout>
</template>
