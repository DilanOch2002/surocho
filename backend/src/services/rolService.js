import { pool } from '../config/db.js'

export const obtenerRoles = async () => {
  const { rows } = await pool.query(
    'SELECT id, nombre FROM roles ORDER BY nombre'
  )
  return rows
}