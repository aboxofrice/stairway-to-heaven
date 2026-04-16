const API_BASE = '/api';

export const exportService = {
  async downloadCSV(): Promise<void> {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_BASE}/export/csv`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to export inventory');
    }

    // Get filename from Content-Disposition header or use default
    const contentDisposition = response.headers.get('Content-Disposition');
    let filename = 'inventory-export.csv';
    if (contentDisposition) {
      const match = contentDisposition.match(/filename="(.+)"/);
      if (match) {
        filename = match[1];
      }
    }

    // Create blob and download
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  },

  async getSummary(): Promise<{
    summary: {
      itemCount: number;
      categoryCount: number;
      beneficiaryCount: number;
      totalValue: number;
    };
  }> {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_BASE}/export/summary`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get summary');
    }

    return response.json();
  },
};
