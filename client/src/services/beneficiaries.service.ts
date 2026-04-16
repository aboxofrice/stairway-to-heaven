import { api } from './api';
import type { Beneficiary, CreateBeneficiaryRequest } from '@/types';

export const beneficiariesService = {
  async list(): Promise<{ beneficiaries: Beneficiary[] }> {
    return api.get<{ beneficiaries: Beneficiary[] }>('/beneficiaries');
  },

  async get(id: string): Promise<{ beneficiary: Beneficiary }> {
    return api.get<{ beneficiary: Beneficiary }>(`/beneficiaries/${id}`);
  },

  async create(data: CreateBeneficiaryRequest): Promise<{ beneficiary: Beneficiary }> {
    return api.post<{ beneficiary: Beneficiary }>('/beneficiaries', data);
  },

  async update(id: string, data: CreateBeneficiaryRequest): Promise<{ beneficiary: Beneficiary }> {
    return api.put<{ beneficiary: Beneficiary }>(`/beneficiaries/${id}`, data);
  },

  async delete(id: string): Promise<{ success: boolean }> {
    return api.delete<{ success: boolean }>(`/beneficiaries/${id}`);
  },
};
