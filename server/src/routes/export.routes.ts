import { Router } from 'express';
import { exportToCSV, getExportSummary } from '../controllers/export.controller.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.use(authMiddleware);

router.get('/csv', exportToCSV);
router.get('/summary', getExportSummary);

export default router;
