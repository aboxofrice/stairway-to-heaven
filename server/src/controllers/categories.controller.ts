import { Response } from 'express';
import { z } from 'zod';
import prisma from '../utils/db.js';
import { AuthRequest } from '../middleware/auth.js';

export const categorySchema = z.object({
  name: z.string().min(1, 'Name is required'),
});

export async function listCategories(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;

    const categories = await prisma.category.findMany({
      where: { userId },
      include: {
        _count: {
          select: { items: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    res.json({ categories });
  } catch (error) {
    console.error('List categories error:', error);
    res.status(500).json({ error: 'Failed to list categories' });
  }
}

export async function createCategory(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { name } = req.body;

    // Check for duplicate
    const existing = await prisma.category.findFirst({
      where: { userId, name },
    });

    if (existing) {
      return res.status(400).json({ error: 'Category already exists' });
    }

    const category = await prisma.category.create({
      data: { userId, name },
    });

    res.status(201).json({ category });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ error: 'Failed to create category' });
  }
}

export async function updateCategory(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    const { name } = req.body;

    // Check ownership
    const existing = await prisma.category.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Category not found' });
    }

    // Check for duplicate name
    const duplicate = await prisma.category.findFirst({
      where: { userId, name, NOT: { id } },
    });

    if (duplicate) {
      return res.status(400).json({ error: 'Category name already exists' });
    }

    const category = await prisma.category.update({
      where: { id },
      data: { name },
    });

    res.json({ category });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({ error: 'Failed to update category' });
  }
}

export async function deleteCategory(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    // Check ownership
    const existing = await prisma.category.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Category not found' });
    }

    await prisma.category.delete({
      where: { id },
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ error: 'Failed to delete category' });
  }
}
