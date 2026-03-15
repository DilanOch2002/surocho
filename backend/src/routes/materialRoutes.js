import { Router } from 'express'
import * as materialController from '../controllers/materialController.js'
import auth from '../middlewares/auth.js'
import roles from '../middlewares/roles.js'
import upload from '../middlewares/uploadMaterialFoto.js'

const router = Router()

router.get(
  '/',
  auth,
  roles(['ADMIN_SISTEMA','JEFE_EMPRESA','SUPERVISOR_OBRA','SUPERINTENDENTE']),
  materialController.getMateriales
)

router.post(
  '/',
  auth,
  roles(['ADMIN_SISTEMA','JEFE_EMPRESA','SUPERVISOR_OBRA','SUPERINTENDENTE']),
  upload.single('foto'),
  materialController.createMaterial
)

router.put(
  '/:id',
  auth,
  roles(['ADMIN_SISTEMA','JEFE_EMPRESA','SUPERVISOR_OBRA','SUPERINTENDENTE']),
  upload.single('foto'),
  materialController.updateMaterial
)

router.delete(
  '/:id',
  auth,
  roles(['ADMIN_SISTEMA','JEFE_EMPRESA','SUPERVISOR_OBRA','SUPERINTENDENTE']),
  materialController.deleteMaterial
)

export default router