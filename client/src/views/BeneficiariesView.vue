<script setup lang="ts">
import { ref, onMounted } from 'vue';
import AppLayout from '@/components/AppLayout.vue';
import { useBeneficiariesStore } from '@/stores/beneficiaries';
import type { Beneficiary, CreateBeneficiaryRequest } from '@/types';

const beneficiariesStore = useBeneficiariesStore();

const showModal = ref(false);
const editingBeneficiary = ref<Beneficiary | null>(null);
const form = ref<CreateBeneficiaryRequest>({
  name: '',
  relationship: '',
  contactInfo: '',
  notes: '',
});

function openCreateModal() {
  editingBeneficiary.value = null;
  form.value = { name: '', relationship: '', contactInfo: '', notes: '' };
  showModal.value = true;
}

function openEditModal(beneficiary: Beneficiary) {
  editingBeneficiary.value = beneficiary;
  form.value = {
    name: beneficiary.name,
    relationship: beneficiary.relationship || '',
    contactInfo: beneficiary.contactInfo || '',
    notes: beneficiary.notes || '',
  };
  showModal.value = true;
}

function closeModal() {
  showModal.value = false;
  editingBeneficiary.value = null;
  form.value = { name: '', relationship: '', contactInfo: '', notes: '' };
}

async function handleSubmit() {
  if (!form.value.name.trim()) return;

  if (editingBeneficiary.value) {
    await beneficiariesStore.updateBeneficiary(editingBeneficiary.value.id, form.value);
  } else {
    await beneficiariesStore.createBeneficiary(form.value);
  }

  closeModal();
}

async function handleDelete(id: string) {
  if (confirm('Are you sure you want to delete this beneficiary? Items assigned to this beneficiary will be unassigned.')) {
    await beneficiariesStore.deleteBeneficiary(id);
  }
}

onMounted(() => {
  beneficiariesStore.fetchBeneficiaries();
});
</script>

<template>
  <AppLayout>
    <!-- Header -->
    <div class="mb-6 flex justify-between items-center">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Beneficiaries</h1>
        <p class="text-gray-500">{{ beneficiariesStore.beneficiaries.length }} beneficiaries</p>
      </div>
      <button
        @click="openCreateModal"
        class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
      >
        Add Beneficiary
      </button>
    </div>

    <!-- Loading -->
    <div v-if="beneficiariesStore.loading" class="text-center py-12">
      <p class="text-gray-500">Loading beneficiaries...</p>
    </div>

    <!-- Empty state -->
    <div v-else-if="beneficiariesStore.beneficiaries.length === 0" class="text-center py-12 bg-white rounded-lg shadow">
      <p class="text-gray-500 mb-4">No beneficiaries yet</p>
      <button @click="openCreateModal" class="text-indigo-600 hover:text-indigo-500">
        Add your first beneficiary
      </button>
    </div>

    <!-- Beneficiaries grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="beneficiary in beneficiariesStore.beneficiaries"
        :key="beneficiary.id"
        class="bg-white rounded-lg shadow p-4"
      >
        <div class="flex justify-between items-start mb-2">
          <div>
            <h3 class="font-semibold text-gray-900">{{ beneficiary.name }}</h3>
            <p v-if="beneficiary.relationship" class="text-sm text-gray-500">
              {{ beneficiary.relationship }}
            </p>
          </div>
          <span class="text-sm text-indigo-600">
            {{ beneficiary._count?.items || 0 }} items
          </span>
        </div>

        <p v-if="beneficiary.contactInfo" class="text-sm text-gray-600 mb-2">
          {{ beneficiary.contactInfo }}
        </p>

        <p v-if="beneficiary.notes" class="text-sm text-gray-500 mb-3 line-clamp-2">
          {{ beneficiary.notes }}
        </p>

        <div class="flex justify-end gap-2 pt-3 border-t">
          <button @click="openEditModal(beneficiary)" class="text-sm text-gray-600 hover:text-gray-900">
            Edit
          </button>
          <button @click="handleDelete(beneficiary.id)" class="text-sm text-red-600 hover:text-red-900">
            Delete
          </button>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">
          {{ editingBeneficiary ? 'Edit Beneficiary' : 'Add Beneficiary' }}
        </h2>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
              Name <span class="text-red-500">*</span>
            </label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter name"
            />
          </div>

          <div>
            <label for="relationship" class="block text-sm font-medium text-gray-700 mb-1">
              Relationship
            </label>
            <input
              id="relationship"
              v-model="form.relationship"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g., Son, Daughter, Spouse"
            />
          </div>

          <div>
            <label for="contactInfo" class="block text-sm font-medium text-gray-700 mb-1">
              Contact Info
            </label>
            <input
              id="contactInfo"
              v-model="form.contactInfo"
              type="text"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Email or phone"
            />
          </div>

          <div>
            <label for="notes" class="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              id="notes"
              v-model="form.notes"
              rows="2"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Additional notes..."
            ></textarea>
          </div>

          <div class="flex justify-end gap-3 pt-2">
            <button
              type="button"
              @click="closeModal"
              class="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="beneficiariesStore.loading"
              class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
            >
              {{ beneficiariesStore.loading ? 'Saving...' : 'Save' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </AppLayout>
</template>
