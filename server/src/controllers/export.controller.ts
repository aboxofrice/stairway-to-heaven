import { Response } from 'express';
import prisma from '../utils/db.js';
import { AuthRequest } from '../middleware/auth.js';

function escapeCSV(value: string | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatDate(date: Date | null | undefined): string {
  if (!date) return '';
  return date.toISOString().split('T')[0];
}

function formatCurrency(value: number | null | undefined | unknown): string {
  if (value === null || value === undefined) return '';
  return String(value);
}

export async function exportToCSV(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;

    const items = await prisma.item.findMany({
      where: { userId },
      include: {
        category: true,
        beneficiary: true,
        photos: true,
      },
      orderBy: { name: 'asc' },
    });

    // CSV Headers
    const headers = [
      'Name',
      'Description',
      'Category',
      'Estimated Value',
      'Purchase Date',
      'Serial Number',
      'Location',
      'Condition',
      'Beneficiary',
      'Beneficiary Relationship',
      'Notes',
      'Photos Count',
      'Created At',
      'Updated At',
    ];

    // CSV Rows
    const rows = items.map((item) => [
      escapeCSV(item.name),
      escapeCSV(item.description),
      escapeCSV(item.category?.name),
      formatCurrency(item.estimatedValue),
      formatDate(item.purchaseDate),
      escapeCSV(item.serialNumber),
      escapeCSV(item.location),
      escapeCSV(item.condition),
      escapeCSV(item.beneficiary?.name),
      escapeCSV(item.beneficiary?.relationship),
      escapeCSV(item.notes),
      String(item.photos.length),
      formatDate(item.createdAt),
      formatDate(item.updatedAt),
    ]);

    // Build CSV content
    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(',')),
    ].join('\n');

    // Set headers for file download
    const filename = `inventory-export-${new Date().toISOString().split('T')[0]}.csv`;
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    res.send(csvContent);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Failed to export inventory' });
  }
}

export async function getExportSummary(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;

    const [itemCount, categoryCount, beneficiaryCount, totalValue] = await Promise.all([
      prisma.item.count({ where: { userId } }),
      prisma.category.count({ where: { userId } }),
      prisma.beneficiary.count({ where: { userId } }),
      prisma.item.aggregate({
        where: { userId },
        _sum: { estimatedValue: true },
      }),
    ]);

    res.json({
      summary: {
        itemCount,
        categoryCount,
        beneficiaryCount,
        totalValue: totalValue._sum.estimatedValue || 0,
      },
    });
  } catch (error) {
    console.error('Export summary error:', error);
    res.status(500).json({ error: 'Failed to get summary' });
  }
}
