import type { ItemPhoto } from '@/types';

const API_BASE = '/api';

export const photosService = {
  async getPhotos(itemId: string): Promise<{ photos: ItemPhoto[] }> {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE}/items/${itemId}/photos`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to get photos');
    }

    return response.json();
  },

  async uploadPhotos(itemId: string, files: File[]): Promise<{ photos: ItemPhoto[] }> {
    const token = localStorage.getItem('token');
    const formData = new FormData();

    for (const file of files) {
      formData.append('photos', file);
    }

    const response = await fetch(`${API_BASE}/items/${itemId}/photos`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to upload photos');
    }

    return response.json();
  },

  async deletePhoto(itemId: string, photoId: string): Promise<{ success: boolean }> {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE}/items/${itemId}/photos/${photoId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to delete photo');
    }

    return response.json();
  },
};
