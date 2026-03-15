import express from 'express'
import { listarRoles } from '../controllers/rolController.js'
import authMiddleware from '../middlewares/auth.js'

const router = express.Router()

// listar roles (protegido)
router.get('/', authMiddleware, listarRoles)

export default router