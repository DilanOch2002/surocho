import { pool } from '../config/db.js'

export const registrarEntrada = async (usuarioId, foto) => {

  const existe = await pool.query(
    `SELECT id FROM asistencias
     WHERE usuario_id = $1
     AND fecha = CURRENT_DATE`,
    [usuarioId]
  )

  if (existe.rows.length > 0) {
    throw new Error('Entrada ya registrada hoy')
  }

  await pool.query(
    `INSERT INTO asistencias
     (usuario_id, fecha, hora_entrada, foto_entrada)
     VALUES ($1, CURRENT_DATE, NOW(), $2)`,
    [usuarioId, foto]
  )
}

export const registrarSalida = async (usuarioId, foto) => {

  const hora = new Date().getHours()

  if (hora < 16) {
    throw new Error('La salida se habilita a las 16:00')
  }

  await pool.query(
    `UPDATE asistencias
     SET hora_salida = NOW(),
         foto_salida = $2
     WHERE usuario_id = $1
     AND fecha = CURRENT_DATE`,
    [usuarioId, foto]
  )
}

export const asistenciaHoy = async (usuarioId) => {

  const { rows } = await pool.query(
    `SELECT *
     FROM asistencias
     WHERE usuario_id = $1
     AND fecha = CURRENT_DATE`,
    [usuarioId]
  )

  return rows[0]
}

export const asistenciaAdmin = async () => {

  const { rows } = await pool.query(
    `SELECT
     u.nombre,
     a.fecha,
     a.hora_entrada,
     a.hora_salida,
     a.foto_entrada,
     a.foto_salida
     FROM asistencias a
     JOIN usuarios u ON u.id = a.usuario_id
     WHERE a.fecha = CURRENT_DATE
     ORDER BY a.hora_entrada`
  )

  return rows
}