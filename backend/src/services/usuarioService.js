import { pool } from '../config/db.js'
import bcrypt from 'bcryptjs'

export const crearUsuario = async (data) => {
  const {
    nombre,
    apellido_paterno,
    apellido_materno,
    fecha_nacimiento,
    email,
    telefono,
    curp,
    numero_imss,
    password,
    foto,
    activo = true,
    roles = []
  } = data

  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const passwordHash = await bcrypt.hash(password, 10)

    // INSERT usuario con RETURNING id (PostgreSQL)
    const { rows } = await client.query(
      `INSERT INTO usuarios
       (nombre, apellido_paterno, apellido_materno, fecha_nacimiento,
        email, telefono, curp, numero_imss, password, foto, activo)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       RETURNING id`,
      [
        nombre,
        apellido_paterno,
        apellido_materno,
        fecha_nacimiento,
        email,
        telefono,
        curp,
        numero_imss,
        passwordHash,
        foto,
        activo
      ]
    )

    const usuarioId = rows[0].id

    // Insertar roles
    for (const rolId of roles) {
      await client.query(
        `INSERT INTO usuario_roles (usuario_id, rol_id)
         VALUES ($1, $2)`,
        [usuarioId, rolId]
      )
    }

    await client.query('COMMIT')
    return usuarioId

  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

export const loginUsuario = async (email, password) => {
  const { rows } = await pool.query(
    `SELECT id, nombre, email, password, activo
     FROM usuarios
     WHERE email = $1`,
    [email]
  )

  if (rows.length === 0) return null

  const usuario = rows[0]

  if (!usuario.activo) return null

  const match = await bcrypt.compare(password, usuario.password)
  if (!match) return null

  // Obtener roles
  const { rows: roles } = await pool.query(
    `SELECT r.nombre
     FROM roles r
     INNER JOIN usuario_roles ur
       ON ur.rol_id = r.id
     WHERE ur.usuario_id = $1`,
    [usuario.id]
  )

  return {
    id: usuario.id,
    nombre: usuario.nombre,
    email: usuario.email,
    roles: roles.map(r => r.nombre)
  }
}

export const cumpleanosHoy = async () => {

 const {rows} = await pool.query(
 `
 SELECT id,nombre
 FROM usuarios
 WHERE EXTRACT(MONTH FROM fecha_nacimiento)=EXTRACT(MONTH FROM CURRENT_DATE)
 AND EXTRACT(DAY FROM fecha_nacimiento)=EXTRACT(DAY FROM CURRENT_DATE)
 `
 )

 return rows
}