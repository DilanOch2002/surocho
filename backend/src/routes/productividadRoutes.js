import express from 'express'
import { obtenerProductividad } from '../controllers/productividadController.js'
import authMiddleware from '../middlewares/auth.js'

const router = express.Router()

router.get('/', authMiddleware, obtenerProductividad)

export default router