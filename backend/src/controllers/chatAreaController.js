import { pool } from '../config/db.js'

// ===============================
// GET mensajes por área
// ===============================
export const obtenerMensajesPorArea = async (req, res) => {
  const { areaId } = req.params

  try {
    const { rows } = await pool.query(
      `
      SELECT 
        cam.id,
        cam.mensaje,
        cam.imagen,
        cam.created_at,
        u.nombre,
        u.apellido_paterno
      FROM chat_area_mensajes cam
      JOIN usuarios u ON cam.usuario_id = u.id
      WHERE cam.area_id = $1
      ORDER BY cam.created_at ASC
      LIMIT 200
      `,
      [areaId]
    )

    res.json(rows)
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error al obtener mensajes' })
  }
}

// ===============================
// POST crear mensaje
// ===============================
export const crearMensajeArea = async (req, res) => {
  const { areaId } = req.params
  const { mensaje } = req.body
  const usuario_id = req.user.id
  const imagen = req.file ? req.file.filename : null

  if (!mensaje && !imagen) {
    return res.status(400).json({ message: 'Mensaje o imagen requerido' })
  }

  try {
    // INSERT adaptado a PostgreSQL
    const result = await pool.query(
      `
      INSERT INTO chat_area_mensajes (area_id, usuario_id, mensaje, imagen)
      VALUES ($1, $2, $3, $4)
      RETURNING id
      `,
      [areaId, usuario_id, mensaje || null, imagen]
    )

    const nuevoId = result.rows[0].id

    // Obtener mensaje recién creado
    const { rows } = await pool.query(
      `
      SELECT 
        cam.id,
        cam.mensaje,
        cam.imagen,
        cam.created_at,
        u.nombre,
        u.apellido_paterno
      FROM chat_area_mensajes cam
      JOIN usuarios u ON cam.usuario_id = u.id
      WHERE cam.id = $1
      `,
      [nuevoId]
    )

    res.status(201).json(rows[0])

  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error al crear mensaje' })
  }
}