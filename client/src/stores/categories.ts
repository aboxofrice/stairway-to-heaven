import { defineStore } from 'pinia';
import { ref } from 'vue';
import { categoriesService } from '@/services/categories.service';
import type { Category, CreateCategoryRequest } from '@/types';

export const useCategoriesStore = defineStore('categories', () => {
  const categories = ref<Category[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchCategories() {
    loading.value = true;
    error.value = null;
    try {
      const response = await categoriesService.list();
      categories.value = response.categories;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch categories';
    } finally {
      loading.value = false;
    }
  }

  async function createCategory(data: CreateCategoryRequest) {
    loading.value = true;
    error.value = null;
    try {
      const response = await categoriesService.create(data);
      categories.value.push(response.category);
      categories.value.sort((a, b) => a.name.localeCompare(b.name));
      return response.category;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create category';
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function updateCategory(id: string, data: CreateCategoryRequest) {
    loading.value = true;
    error.value = null;
    try {
      const response = await categoriesService.update(id, data);
      const index = categories.value.findIndex((cat) => cat.id === id);
      if (index !== -1) {
        categories.value[index] = response.category;
      }
      categories.value.sort((a, b) => a.name.localeCompare(b.name));
      return response.category;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update category';
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function deleteCategory(id: string) {
    loading.value = true;
    error.value = null;
    try {
      await categoriesService.delete(id);
      categories.value = categories.value.filter((cat) => cat.id !== id);
      return true;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete category';
      return false;
    } finally {
      loading.value = false;
    }
  }

  return {
    categories,
    loading,
    error,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
});
