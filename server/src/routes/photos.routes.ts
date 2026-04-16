import { Router } from 'express';
import { uploadPhotos, deletePhoto, getItemPhotos } from '../controllers/photos.controller.js';
import { authMiddleware } from '../middleware/auth.js';
import { uploadMultiple } from '../middleware/upload.js';

const router = Router();

router.use(authMiddleware);

// Get all photos for an item
router.get('/items/:itemId/photos', getItemPhotos);

// Upload photos to an item
router.post('/items/:itemId/photos', uploadMultiple, uploadPhotos);

// Delete a photo
router.delete('/items/:itemId/photos/:photoId', deletePhoto);

export default router;
