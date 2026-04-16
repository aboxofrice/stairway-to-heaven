import { Router } from 'express';
import {
  listItems,
  getItem,
  createItem,
  updateItem,
  deleteItem,
  createItemSchema,
  updateItemSchema,
} from '../controllers/items.controller.js';
import { authMiddleware } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.use(authMiddleware);

router.get('/', listItems);
router.get('/:id', getItem);
router.post('/', validate(createItemSchema), createItem);
router.put('/:id', validate(updateItemSchema), updateItem);
router.delete('/:id', deleteItem);

export default router;
