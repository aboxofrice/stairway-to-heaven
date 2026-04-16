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
        <h1 class="text-2xl font-bold text-gray-900">Categories</h1>
        <p class="text-gray-500">{{ categoriesStore.categories.length }} categories</p>
      </div>
      <button
        @click="openCreateModal"
        class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
      >
        Add Category
      </button>
    </div>

    <!-- Loading -->
    <div v-if="categoriesStore.loading" class="text-center py-12">
      <p class="text-gray-500">Loading categories...</p>
    </div>

    <!-- Empty state -->
    <div v-else-if="categoriesStore.categories.length === 0" class="text-center py-12 bg-white rounded-lg shadow">
      <p class="text-gray-500 mb-4">No categories yet</p>
      <button @click="openCreateModal" class="text-indigo-600 hover:text-indigo-500">
        Add your first category
      </button>
    </div>

    <!-- Categories list -->
    <div v-else class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="category in categoriesStore.categories" :key="category.id">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ category.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
              {{ category._count?.items || 0 }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
              <button @click="openEditModal(category)" class="text-indigo-600 hover:text-indigo-900 mr-4">
                Edit
              </button>
              <button @click="handleDelete(category.id)" class="text-red-600 hover:text-red-900">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">
          {{ editingCategory ? 'Edit Category' : 'Add Category' }}
        </h2>

        <form @submit.prevent="handleSubmit">
          <div class="mb-4">
            <label for="categoryName" class="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              id="categoryName"
              v-model="categoryName"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter category name"
            />
          </div>

          <div class="flex justify-end gap-3">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="categoriesStore.loading"
              class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              {{ categoriesStore.loading ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </AppLayout>
</template>
