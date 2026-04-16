import { defineStore } from 'pinia';
import { ref } from 'vue';
import { beneficiariesService } from '@/services/beneficiaries.service';
import type { Beneficiary, CreateBeneficiaryRequest } from '@/types';

export const useBeneficiariesStore = defineStore('beneficiaries', () => {
  const beneficiaries = ref<Beneficiary[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchBeneficiaries() {
    loading.value = true;
    error.value = null;
    try {
      const response = await beneficiariesService.list();
      beneficiaries.value = response.beneficiaries;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to fetch beneficiaries';
    } finally {
      loading.value = false;
    }
  }

  async function createBeneficiary(data: CreateBeneficiaryRequest) {
    loading.value = true;
    error.value = null;
    try {
      const response = await beneficiariesService.create(data);
      beneficiaries.value.push(response.beneficiary);
      beneficiaries.value.sort((a, b) => a.name.localeCompare(b.name));
      return response.beneficiary;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create beneficiary';
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function updateBeneficiary(id: string, data: CreateBeneficiaryRequest) {
    loading.value = true;
    error.value = null;
    try {
      const response = await beneficiariesService.update(id, data);
      const index = beneficiaries.value.findIndex((b) => b.id === id);
      if (index !== -1) {
        beneficiaries.value[index] = response.beneficiary;
      }
      beneficiaries.value.sort((a, b) => a.name.localeCompare(b.name));
      return response.beneficiary;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to update beneficiary';
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function deleteBeneficiary(id: string) {
    loading.value = true;
    error.value = null;
    try {
      await beneficiariesService.delete(id);
      beneficiaries.value = beneficiaries.value.filter((b) => b.id !== id);
      return true;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to delete beneficiary';
      return false;
    } finally {
      loading.value = false;
    }
  }

  return {
    beneficiaries,
    loading,
    error,
    fetchBeneficiaries,
    createBeneficiary,
    updateBeneficiary,
    deleteBeneficiary,
  };
});
