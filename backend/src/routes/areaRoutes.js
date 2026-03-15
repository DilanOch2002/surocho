// routes/areaRoutes.js
import { Router } from 'express';
import {
  listarAreas,
  registrarArea,
  editarArea,
  desactivarArea
} from '../controllers/areaController.js';
import auth from '../middlewares/auth.js';

const router = Router();

router.get('/', auth, listarAreas);
router.post('/', auth, registrarArea);
router.put('/:id', auth, editarArea);
router.patch('/:id/estado', auth, desactivarArea);

export default router;