import { Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import prisma from '../utils/db.js';
import { AuthRequest } from '../middleware/auth.js';

const UPLOAD_DIR = process.env.UPLOAD_DIR || '../uploads';

export async function uploadPhotos(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { itemId } = req.params;
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    // Verify item ownership
    const item = await prisma.item.findFirst({
      where: { id: itemId, userId },
    });

    if (!item) {
      // Clean up uploaded files
      for (const file of files) {
        await fs.unlink(file.path).catch(() => {});
      }
      return res.status(404).json({ error: 'Item not found' });
    }

    // Create photo records
    const photos = await Promise.all(
      files.map((file) =>
        prisma.itemPhoto.create({
          data: {
            itemId,
            filePath: `/uploads/${file.filename}`,
            filename: file.originalname,
          },
        })
      )
    );

    res.status(201).json({ photos });
  } catch (error) {
    console.error('Upload photos error:', error);
    res.status(500).json({ error: 'Failed to upload photos' });
  }
}

export async function deletePhoto(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { itemId, photoId } = req.params;

    // Verify item ownership
    const item = await prisma.item.findFirst({
      where: { id: itemId, userId },
    });

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    // Find the photo
    const photo = await prisma.itemPhoto.findFirst({
      where: { id: photoId, itemId },
    });

    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }

    // Delete the file
    const filePath = path.resolve(__dirname, '../../', UPLOAD_DIR, path.basename(photo.filePath));
    await fs.unlink(filePath).catch(() => {
      // File might not exist, continue anyway
    });

    // Delete the record
    await prisma.itemPhoto.delete({
      where: { id: photoId },
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete photo error:', error);
    res.status(500).json({ error: 'Failed to delete photo' });
  }
}

export async function getItemPhotos(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { itemId } = req.params;

    // Verify item ownership
    const item = await prisma.item.findFirst({
      where: { id: itemId, userId },
    });

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    const photos = await prisma.itemPhoto.findMany({
      where: { itemId },
      orderBy: { uploadedAt: 'desc' },
    });

    res.json({ photos });
  } catch (error) {
    console.error('Get photos error:', error);
    res.status(500).json({ error: 'Failed to get photos' });
  }
}
