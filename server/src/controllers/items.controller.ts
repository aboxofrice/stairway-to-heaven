import { Response } from 'express';
import { z } from 'zod';
import prisma from '../utils/db.js';
import { AuthRequest } from '../middleware/auth.js';

export const createItemSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  categoryId: z.string().optional(),
  beneficiaryId: z.string().optional(),
  estimatedValue: z.number().positive().optional(),
  purchaseDate: z.string().optional(),
  serialNumber: z.string().optional(),
  location: z.string().optional(),
  condition: z.string().optional(),
  notes: z.string().optional(),
});

export const updateItemSchema = createItemSchema.partial();

export async function listItems(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { categoryId, beneficiaryId, search } = req.query;

    const where: Record<string, unknown> = { userId };

    if (categoryId) {
      where.categoryId = categoryId as string;
    }

    if (beneficiaryId) {
      where.beneficiaryId = beneficiaryId as string;
    }

    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
        { serialNumber: { contains: search as string, mode: 'insensitive' } },
        { location: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const items = await prisma.item.findMany({
      where,
      include: {
        category: true,
        beneficiary: true,
        photos: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ items });
  } catch (error) {
    console.error('List items error:', error);
    res.status(500).json({ error: 'Failed to list items' });
  }
}

export async function getItem(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const item = await prisma.item.findFirst({
      where: { id, userId },
      include: {
        category: true,
        beneficiary: true,
        photos: true,
      },
    });

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({ item });
  } catch (error) {
    console.error('Get item error:', error);
    res.status(500).json({ error: 'Failed to get item' });
  }
}

export async function createItem(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const data = req.body;

    const item = await prisma.item.create({
      data: {
        userId,
        name: data.name,
        description: data.description,
        categoryId: data.categoryId || null,
        beneficiaryId: data.beneficiaryId || null,
        estimatedValue: data.estimatedValue,
        purchaseDate: data.purchaseDate ? new Date(data.purchaseDate) : null,
        serialNumber: data.serialNumber,
        location: data.location,
        condition: data.condition,
        notes: data.notes,
      },
      include: {
        category: true,
        beneficiary: true,
        photos: true,
      },
    });

    res.status(201).json({ item });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ error: 'Failed to create item' });
  }
}

export async function updateItem(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    const data = req.body;

    // Check ownership
    const existing = await prisma.item.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Item not found' });
    }

    const item = await prisma.item.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        categoryId: data.categoryId || null,
        beneficiaryId: data.beneficiaryId || null,
        estimatedValue: data.estimatedValue,
        purchaseDate: data.purchaseDate ? new Date(data.purchaseDate) : null,
        serialNumber: data.serialNumber,
        location: data.location,
        condition: data.condition,
        notes: data.notes,
      },
      include: {
        category: true,
        beneficiary: true,
        photos: true,
      },
    });

    res.json({ item });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ error: 'Failed to update item' });
  }
}

export async function deleteItem(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    // Check ownership
    const existing = await prisma.item.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Item not found' });
    }

    await prisma.item.delete({
      where: { id },
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ error: 'Failed to delete item' });
  }
}
