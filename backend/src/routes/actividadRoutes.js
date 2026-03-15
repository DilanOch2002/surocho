import express from 'express'
import authMiddleware from '../middlewares/auth.js'

import {
  crear,
  listar,
  listarArchivadas,
  listarTecnicos,
  editar,
  actualizarEstado,
  cerrar,
  archivar,
  restaurar,
  eliminarArchivada
} from '../controllers/actividadController.js'

const router = express.Router()

router.use(authMiddleware)

router.get('/', listar)
router.get('/archivadas', listarArchivadas)
router.get('/tecnicos', listarTecnicos)

router.post('/', crear)
router.put('/:id', editar)
router.put('/:id/archivar', archivar)

router.patch('/:id/estado', actualizarEstado)
router.patch('/:id/cerrar', cerrar)


router.delete('/archivadas/:id', eliminarArchivada)
router.patch('/:id/restaurar', restaurar)

export default router