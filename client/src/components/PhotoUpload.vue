<script setup lang="ts">
import { ref } from 'vue';
import { photosService } from '@/services/photos.service';
import type { ItemPhoto } from '@/types';

const props = defineProps<{
  itemId: string;
  photos: ItemPhoto[];
}>();

const emit = defineEmits<{
  (e: 'update', photos: ItemPhoto[]): void;
}>();

const uploading = ref(false);
const error = ref<string | null>(null);
const fileInput = ref<HTMLInputElement | null>(null);

function triggerUpload() {
  fileInput.value?.click();
}

async function handleFileSelect(event: Event) {
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files || []);

  if (files.length === 0) return;

  uploading.value = true;
  error.value = null;

  try {
    const response = await photosService.uploadPhotos(props.itemId, files);
    emit('update', [...props.photos, ...response.photos]);
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to upload photos';
  } finally {
    uploading.value = false;
    // Reset input
    if (input) input.value = '';
  }
}

async function handleDelete(photoId: string) {
  if (!confirm('Are you sure you want to delete this photo?')) return;

  error.value = null;

  try {
    await photosService.deletePhoto(props.itemId, photoId);
    emit('update', props.photos.filter((p) => p.id !== photoId));
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to delete photo';
  }
}
</script>

<template>
  <div>
    <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
      {{ error }}
    </div>

    <!-- Photo grid -->
    <div v-if="photos.length > 0" class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
      <div
        v-for="photo in photos"
        :key="photo.id"
        class="relative group"
      >
        <img
          :src="photo.filePath"
          :alt="photo.filename"
          class="w-full h-32 object-cover rounded-lg"
        />
        <button
          @click="handleDelete(photo.id)"
          class="absolute top-2 right-2 bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          title="Delete photo"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Upload area -->
    <div
      @click="triggerUpload"
      class="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50/30 transition-colors"
      :class="{ 'opacity-50 pointer-events-none': uploading }"
    >
      <input
        ref="fileInput"
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        multiple
        class="hidden"
        @change="handleFileSelect"
      />
      <div v-if="uploading" class="text-gray-500">
        Uploading...
      </div>
      <div v-else>
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p class="mt-2 text-sm text-gray-600">
          Click to upload photos
        </p>
        <p class="mt-1 text-xs text-gray-500">
          JPEG, PNG, GIF, WebP up to 5MB
        </p>
      </div>
    </div>
  </div>
</template>
