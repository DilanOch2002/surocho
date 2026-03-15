import express from 'express'
import authMiddleware from '../middlewares/auth.js'
import {
obtenerEventos,
crearEvento,
actualizarEvento,
eliminarEvento
} from '../controllers/eventoController.js'

const router = express.Router()

router.get('/',authMiddleware,obtenerEventos)

router.post('/',authMiddleware,crearEvento)

router.put('/:id',authMiddleware,actualizarEvento)

router.delete('/:id',authMiddleware,eliminarEvento)

export default router