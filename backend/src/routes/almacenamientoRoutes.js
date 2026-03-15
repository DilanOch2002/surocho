import { Router } from 'express'
import auth from '../middlewares/auth.js'
import { obtenerEvidencias } from '../controllers/almacenamientoController.js'

const router = Router()

router.get('/', auth, obtenerEvidencias)

export default router