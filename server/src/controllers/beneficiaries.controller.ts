import { Response } from 'express';
import { z } from 'zod';
import prisma from '../utils/db.js';
import { AuthRequest } from '../middleware/auth.js';

export const beneficiarySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  relationship: z.string().optional(),
  contactInfo: z.string().optional(),
  notes: z.string().optional(),
});

export async function listBeneficiaries(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;

    const beneficiaries = await prisma.beneficiary.findMany({
      where: { userId },
      include: {
        _count: {
          select: { items: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    res.json({ beneficiaries });
  } catch (error) {
    console.error('List beneficiaries error:', error);
    res.status(500).json({ error: 'Failed to list beneficiaries' });
  }
}

export async function getBeneficiary(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    const beneficiary = await prisma.beneficiary.findFirst({
      where: { id, userId },
      include: {
        items: {
          include: {
            category: true,
            photos: true,
          },
        },
      },
    });

    if (!beneficiary) {
      return res.status(404).json({ error: 'Beneficiary not found' });
    }

    res.json({ beneficiary });
  } catch (error) {
    console.error('Get beneficiary error:', error);
    res.status(500).json({ error: 'Failed to get beneficiary' });
  }
}

export async function createBeneficiary(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { name, relationship, contactInfo, notes } = req.body;

    const beneficiary = await prisma.beneficiary.create({
      data: {
        userId,
        name,
        relationship,
        contactInfo,
        notes,
      },
    });

    res.status(201).json({ beneficiary });
  } catch (error) {
    console.error('Create beneficiary error:', error);
    res.status(500).json({ error: 'Failed to create beneficiary' });
  }
}

export async function updateBeneficiary(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;
    const { name, relationship, contactInfo, notes } = req.body;

    // Check ownership
    const existing = await prisma.beneficiary.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Beneficiary not found' });
    }

    const beneficiary = await prisma.beneficiary.update({
      where: { id },
      data: {
        name,
        relationship,
        contactInfo,
        notes,
      },
    });

    res.json({ beneficiary });
  } catch (error) {
    console.error('Update beneficiary error:', error);
    res.status(500).json({ error: 'Failed to update beneficiary' });
  }
}

export async function deleteBeneficiary(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { id } = req.params;

    // Check ownership
    const existing = await prisma.beneficiary.findFirst({
      where: { id, userId },
    });

    if (!existing) {
      return res.status(404).json({ error: 'Beneficiary not found' });
    }

    await prisma.beneficiary.delete({
      where: { id },
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete beneficiary error:', error);
    res.status(500).json({ error: 'Failed to delete beneficiary' });
  }
}
