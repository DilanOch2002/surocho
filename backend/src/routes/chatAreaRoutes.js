import { Router } from 'express';
import {
  obtenerMensajesPorArea,
  crearMensajeArea
} from '../controllers/chatAreaController.js';
import auth from '../middlewares/auth.js';
import uploadChatAreaImage from '../middlewares/uploadChatAreaImage.js'

const router = Router()

router.get('/:areaId', auth, obtenerMensajesPorArea)

// ⬇️ ahora acepta imagen
router.post(
  '/:areaId',
  auth,
  uploadChatAreaImage.single('imagen'),
  crearMensajeArea
)
export default router;