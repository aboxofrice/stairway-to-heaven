import { Router } from 'express';
import {
  listBeneficiaries,
  getBeneficiary,
  createBeneficiary,
  updateBeneficiary,
  deleteBeneficiary,
  beneficiarySchema,
} from '../controllers/beneficiaries.controller.js';
import { authMiddleware } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(authMiddleware);

router.get('/', listBeneficiaries);
router.get('/:id', getBeneficiary);
router.post('/', validate(beneficiarySchema), createBeneficiary);
router.put('/:id', validate(beneficiarySchema), updateBeneficiary);
router.delete('/:id', deleteBeneficiary);

export default router;
