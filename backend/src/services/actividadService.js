import { pool } from '../config/db.js'

// =============================
// CREAR ACTIVIDAD
// =============================
export const crearActividad = async (data, userId) => {
  const { titulo, descripcion, area_id, tecnicos = [] } = data

  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const result = await client.query(
      `INSERT INTO actividades 
       (titulo, descripcion, area_id, created_by, activo, estado)
       VALUES ($1, $2, $3, $4, true, 'pendiente')
       RETURNING id`,
      [titulo, descripcion, area_id || null, userId]
    )

    const actividadId = result.rows[0].id

    for (const tecnicoId of tecnicos) {
      await client.query(
        `INSERT INTO actividad_tecnicos 
         (actividad_id, usuario_id)
         VALUES ($1,$2)`,
        [actividadId, tecnicoId]
      )
    }

    await client.query('COMMIT')
    return actividadId

  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

// =============================
// OBTENER ACTIVIDADES ACTIVAS
// =============================
export const obtenerActividades = async () => {

  const { rows } = await pool.query(`
    SELECT 
      a.id,
      a.titulo,
      a.descripcion,
      a.estado,
      a.area_id,
      ar.nombre AS area,
      a.activo,
      STRING_AGG(
        CONCAT(u.id, ':', u.nombre, ' ', u.apellido_paterno),
        '|'
      ) AS tecnicos

    FROM actividades a
    LEFT JOIN areas ar ON ar.id = a.area_id
    LEFT JOIN actividad_tecnicos at ON at.actividad_id = a.id
    LEFT JOIN usuarios u ON u.id = at.usuario_id

    WHERE a.activo = true

    GROUP BY a.id, ar.nombre
    ORDER BY a.fecha_creacion DESC
  `)

  return rows
}

// =============================
// OBTENER ARCHIVADAS (PLANTILLAS)
// =============================
export const obtenerArchivadas = async () => {

  const { rows } = await pool.query(`
    SELECT 
      id,
      titulo,
      descripcion,
      area_id
    FROM actividades
    WHERE activo = false
    ORDER BY fecha_creacion DESC
  `)

  return rows
}

// =============================
// OBTENER TECNICOS
// =============================
export const obtenerTecnicos = async () => {

  const { rows } = await pool.query(`
    SELECT 
      u.id,
      CONCAT(u.nombre,' ',u.apellido_paterno) AS nombre

    FROM usuarios u
    JOIN usuario_roles ur ON ur.usuario_id = u.id
    JOIN roles r ON r.id = ur.rol_id

    WHERE r.nombre = 'TECNICO'
    AND u.activo = true
  `)

  return rows
}

// =============================
// EDITAR ACTIVIDAD
// =============================
export const actualizarActividad = async (id, data) => {

  const { titulo, descripcion, area_id, tecnicos = [] } = data

  const client = await pool.connect()

  try {

    await client.query('BEGIN')

    await client.query(
      `UPDATE actividades 
       SET titulo=$1, descripcion=$2, area_id=$3
       WHERE id=$4`,
      [titulo, descripcion, area_id || null, id]
    )

    await client.query(
      `DELETE FROM actividad_tecnicos WHERE actividad_id=$1`,
      [id]
    )

    for (const tecnicoId of tecnicos) {
      await client.query(
        `INSERT INTO actividad_tecnicos (actividad_id,usuario_id)
         VALUES ($1,$2)`,
        [id, tecnicoId]
      )
    }

    await client.query('COMMIT')

  } catch (error) {

    await client.query('ROLLBACK')
    throw error

  } finally {

    client.release()

  }
}

// =============================
// CAMBIAR ESTADO
// =============================
export const actualizarEstadoActividad = async (id, estado) => {

  await pool.query(
    `UPDATE actividades SET estado=$1 WHERE id=$2`,
    [estado, id]
  )
}

// =============================
// ARCHIVAR
// =============================
export const archivarActividad = async (id) => {

  await pool.query(
    `UPDATE actividades SET activo=false WHERE id=$1`,
    [id]
  )
}

// =============================
// RESTAURAR
// =============================
export const restaurarActividad = async (id, userId) => {
  const { rows } = await pool.query(
    `SELECT titulo, descripcion
     FROM actividades
     WHERE id = $1 AND activo = false`,
    [id]
  )

  if (rows.length === 0) return null

  const plantilla = rows[0]

  const result = await pool.query(
    `INSERT INTO actividades
     (titulo, descripcion, estado, created_by, activo, fecha_creacion)
     VALUES ($1, $2, 'pendiente', $3, true, NOW())
     RETURNING id`,
    [
      plantilla.titulo,
      plantilla.descripcion,
      userId
    ]
  )

  return result.rows[0]
}
// =============================
// CERRAR ACTIVIDAD
// =============================
export const cerrarActividad = async (actividadId, usuarioCierra) => {

  const client = await pool.connect()

  try {

    await client.query('BEGIN')

    const result = await client.query(
      `SELECT * FROM actividades WHERE id=$1`,
      [actividadId]
    )

    const actividad = result.rows[0]

    if (!actividad) throw new Error('Actividad no encontrada')

    const { rows } = await client.query(
      `INSERT INTO actividades_cerradas
       (actividad_id,titulo,descripcion,area_id,fecha_creacion,fecha_cierre,cerrado_por)
       VALUES ($1,$2,$3,$4,$5,CURRENT_TIMESTAMP,$6)
       RETURNING id`,
      [
        actividad.id,
        actividad.titulo,
        actividad.descripcion,
        actividad.area_id,
        actividad.fecha_creacion,
        usuarioCierra
      ]
    )

    const actividadCerradaId = rows[0].id

    const { rows: tecnicos } = await client.query(
      `SELECT usuario_id FROM actividad_tecnicos WHERE actividad_id=$1`,
      [actividadId]
    )

    for (const tecnico of tecnicos) {

      await client.query(
        `INSERT INTO actividad_cerrada_tecnicos
         (actividad_cerrada_id,tecnico_id)
         VALUES ($1,$2)`,
        [actividadCerradaId, tecnico.usuario_id]
      )
    }

    await client.query(
      `DELETE FROM actividad_tecnicos WHERE actividad_id=$1`,
      [actividadId]
    )

    await client.query(
      `DELETE FROM actividades WHERE id=$1`,
      [actividadId]
    )

    await client.query('COMMIT')

  } catch (error) {

    await client.query('ROLLBACK')
    throw error

  } finally {

    client.release()

  }
}