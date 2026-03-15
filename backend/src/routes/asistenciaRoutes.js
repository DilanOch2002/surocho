import express from 'express'
import authMiddleware from '../middlewares/auth.js'
import uploadAsistenciaFoto from '../middlewares/uploadAsistenciaFoto.js'
import {
registrarEntrada,
registrarSalida,
obtenerHoy,
obtenerAdmin
} from '../controllers/asistenciaController.js'

const router = express.Router()

router.get('/hoy',authMiddleware,obtenerHoy)

router.post(
'/entrada',
authMiddleware,
uploadAsistenciaFoto.single('foto'),
registrarEntrada
)

router.post(
'/salida',
authMiddleware,
uploadAsistenciaFoto.single('foto'),
registrarSalida
)

router.get('/admin',authMiddleware,obtenerAdmin)

export default router