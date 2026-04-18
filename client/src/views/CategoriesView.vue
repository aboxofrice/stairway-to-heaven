<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AppLayout from '@/components/AppLayout.vue';
import { useCategoriesStore } from '@/stores/categories';
import type { Category } from '@/types';

const categoriesStore = useCategoriesStore();

const showModal = ref(false);
const editingCategory = ref<Category | null>(null);
const categoryName = ref('');

function openCreateModal() {
  editingCategory.value = null;
  categoryName.value = '';
  showModal.value = true;
}

function openEditModal(category: Category) {
  editingCategory.value = category;
  categoryName.value = category.name;
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
  editingCategory.value = null;
  categoryName.value = '';
}

async function handleSubmit() {
  if (!categoryName.value.trim()) return;

  if (editingCategory.value) {
    await categoriesStore.updateCategory(editingCategory.value.id, { name: categoryName.value });
  } else {
    await categoriesStore.createCategory({ name: categoryName.value });
  }

  closeModal();
}

async function handleDelete(id: string) {
  if (confirm('Are you sure you want to delete this category? Items in this category will not be deleted.')) {
    await categoriesStore.deleteCategory(id);
  }
}

onMounted(() => {
  categoriesStore.fetchCategories();
});
</script>

<template>
  <AppLayout>
    <!-- Header -->
    <div class="mb-6 flex justify-between items-center">
      <div>
        <h1 class="text-3xl font-bold text-gray-900 tracking-tight">Categories</h1>
        <p class="text-gray-600 mt-1">{{ categoriesStore.categories.length }} categories</p>
      </div>
      <button
        @click="openCreateModal"
        class="inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
      >
        + Add category
      </button>
    </div>

    <!-- Loading -->
    <div v-if="categoriesStore.loading" class="text-center py-12">
      <p class="text-gray-500">Loading categories...</p>
    </div>

    <!-- Empty state -->
    <div v-else-if="categoriesStore.categories.length === 0" class="text-center py-16 bg-white rounded-xl border border-gray-200 shadow-card">
      <p class="text-gray-700 font-semibold mb-2">No categories yet</p>
      <button @click="openCreateModal" class="text-indigo-600 hover:text-indigo-700 text-sm font-semibold">
        Add your first category →
      </button>
    </div>

    <!-- Categories list -->
    <div v-else class="bg-white rounded-xl border border-gray-200 shadow-card overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</th>
            <th class="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
          <tr v-for="category in categoriesStore.categories" :key="category.id" class="hover:bg-gray-50 transition-colors">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
              {{ category.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
              {{ category._count?.items || 0 }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold">
              <button @click="openEditModal(category)" class="text-gray-600 hover:text-indigo-600 transition-colors mr-4">
                Edit
              </button>
              <button @click="handleDelete(category.id)" class="text-gray-600 hover:text-red-600 transition-colors">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-xl shadow-card-hover p-6 w-full max-w-md">
        <h2 class="text-xl font-bold text-gray-900 tracking-tight mb-4">
          {{ editingCategory ? 'Edit category' : 'Add category' }}
        </h2>

        <form @submit.prevent="handleSubmit">
          <div class="mb-4">
            <label for="categoryName" class="block text-sm font-semibold text-gray-700 mb-1">
              Name
            </label>
            <input
              id="categoryName"
              v-model="categoryName"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              placeholder="Enter category name"
            />
          </div>

          <div class="flex justify-end gap-3">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="categoriesStore.loading"
              class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {{ categoriesStore.loading ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </AppLayout>
</template>
