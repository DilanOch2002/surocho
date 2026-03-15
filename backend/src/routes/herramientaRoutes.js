import { Router } from "express";

import auth from "../middlewares/auth.js";
import roles from "../middlewares/roles.js";
import upload from "../middlewares/uploadHerramientaFoto.js";

import {
  getHerramientas,
  createHerramienta,
  deleteHerramienta
} from "../controllers/herramientaController.js";

const router = Router();

router.get(
  "/",
  auth,
  roles([
    "ADMIN_SISTEMA",
    "JEFE_EMPRESA",
    "SUPERVISOR_OBRA",
    "SUPERINTENDENTE"
  ]),
  getHerramientas
);

router.post(
  "/",
  auth,
  roles([
    "ADMIN_SISTEMA",
    "JEFE_EMPRESA",
    "SUPERVISOR_OBRA",
    "SUPERINTENDENTE"
  ]),
  upload.single("foto"),
  createHerramienta
);

router.delete(
  "/:id",
  auth,
  roles([
    "ADMIN_SISTEMA",
    "JEFE_EMPRESA",
    "SUPERVISOR_OBRA",
    "SUPERINTENDENTE"
  ]),
  deleteHerramienta
);

export default router;