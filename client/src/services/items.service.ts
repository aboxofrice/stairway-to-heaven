import { api } from './api';
import type { Item, CreateItemRequest, UpdateItemRequest } from '@/types';

export interface ItemFilters {
  categoryId?: string;
  beneficiaryId?: string;
  search?: string;
}

export const itemsService = {
  async list(filters?: ItemFilters): Promise<{ items: Item[] }> {
    const params = new URLSearchParams();
    if (filters?.categoryId) params.set('categoryId', filters.categoryId);
    if (filters?.beneficiaryId) params.set('beneficiaryId', filters.beneficiaryId);
    if (filters?.search) params.set('search', filters.search);

    const query = params.toString();
    return api.get<{ items: Item[] }>(`/items${query ? `?${query}` : ''}`);
  },

  async get(id: string): Promise<{ item: Item }> {
    return api.get<{ item: Item }>(`/items/${id}`);
  },

  async create(data: CreateItemRequest): Promise<{ item: Item }> {
    return api.post<{ item: Item }>('/items', data);
  },

  async update(id: string, data: UpdateItemRequest): Promise<{ item: Item }> {
    return api.put<{ item: Item }>(`/items/${id}`, data);
  },

  async delete(id: string): Promise<{ success: boolean }> {
    return api.delete<{ success: boolean }>(`/items/${id}`);
  },
};
