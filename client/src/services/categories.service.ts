import { api } from './api';
import type { Category, CreateCategoryRequest } from '@/types';

export const categoriesService = {
  async list(): Promise<{ categories: Category[] }> {
    return api.get<{ categories: Category[] }>('/categories');
  },

  async create(data: CreateCategoryRequest): Promise<{ category: Category }> {
    return api.post<{ category: Category }>('/categories', data);
  },

  async update(id: string, data: CreateCategoryRequest): Promise<{ category: Category }> {
    return api.put<{ category: Category }>(`/categories/${id}`, data);
  },

  async delete(id: string): Promise<{ success: boolean }> {
    return api.delete<{ success: boolean }>(`/categories/${id}`);
  },
};
