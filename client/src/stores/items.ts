import { defineStore } from 'pinia';
import { ref } from 'vue';
import { itemsService, type ItemFilters } from '@/services/items.service';
import type { Item, CreateItemRequest, UpdateItemRequest } from '@/types';

export const useItemsStore = defineStore('items', () => {
  const items = ref<Item[]>([]);
  const currentItem = ref<Item | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchItems(filters?: ItemFilters) {
    loading.value = true;
    error.value = null;
    try {
      const response = await itemsService.list(filters);
      items.value = response.items;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch items';
    } finally {
      loading.value = false;
    }
  }

  async function fetchItem(id: string) {
    loading.value = true;
    error.value = null;
    try {
      const response = await itemsService.get(id);
      currentItem.value = response.item;
      return response.item;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch item';
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function createItem(data: CreateItemRequest) {
    loading.value = true;
    error.value = null;
    try {
      const response = await itemsService.create(data);
      items.value.unshift(response.item);
      return response.item;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create item';
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function updateItem(id: string, data: UpdateItemRequest) {
    loading.value = true;
    error.value = null;
    try {
      const response = await itemsService.update(id, data);
      const index = items.value.findIndex((item) => item.id === id);
      if (index !== -1) {
        items.value[index] = response.item;
      }
      if (currentItem.value?.id === id) {
        currentItem.value = response.item;
      }
      return response.item;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update item';
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function deleteItem(id: string) {
    loading.value = true;
    error.value = null;
    try {
      await itemsService.delete(id);
      items.value = items.value.filter((item) => item.id !== id);
      if (currentItem.value?.id === id) {
        currentItem.value = null;
      }
      return true;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete item';
      return false;
    } finally {
      loading.value = false;
    }
  }

  return {
    items,
    currentItem,
    loading,
    error,
    fetchItems,
    fetchItem,
    createItem,
    updateItem,
    deleteItem,
  };
});
