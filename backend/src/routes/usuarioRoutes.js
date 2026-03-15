import express from 'express'
import { registrarUsuario, login } from '../controllers/usuarioController.js'
import authMiddleware from '../middlewares/auth.js'
import uploadUsuarioFoto from '../middlewares/uploadUsuarioFoto.js'
import { pool } from '../config/db.js'

const router = express.Router()

// =============================
// LOGIN (PÚBLICO)
// =============================
router.post('/login', login)


// =============================
// CREAR USUARIO
// =============================
router.post(
  '/',
  authMiddleware,
  uploadUsuarioFoto.single('foto'),
  registrarUsuario
)


// =============================
// LISTAR USUARIOS
// =============================
router.get('/', authMiddleware, async (req, res) => {

  try {

    const { rows } = await pool.query(`
      SELECT 
        u.id,
        u.nombre,
        u.apellido_paterno,
        u.apellido_materno,
        u.email,
        u.telefono,
        u.activo,
        r.nombre AS rol_nombre
      FROM usuarios u
      LEFT JOIN usuario_roles ur ON ur.usuario_id = u.id
      LEFT JOIN roles r ON r.id = ur.rol_id
      ORDER BY u.id DESC
    `)

    res.json(rows)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }

})


// =============================
// CUMPLEAÑOS DEL DÍA
// =============================
router.get('/cumpleanos', authMiddleware, async (req, res) => {

  try {

    const { rows } = await pool.query(`
      SELECT 
        id,
        nombre,
        fecha_nacimiento
      FROM usuarios
      WHERE EXTRACT(MONTH FROM fecha_nacimiento) = EXTRACT(MONTH FROM CURRENT_DATE)
      AND EXTRACT(DAY FROM fecha_nacimiento) = EXTRACT(DAY FROM CURRENT_DATE)
    `)

    res.json(rows)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }

})

export default router