import { pool } from '../config/db.js'

export const crearEvento = async (data,userId)=>{

  const {titulo,descripcion,fecha_inicio,fecha_fin} = data

  await pool.query(
  `INSERT INTO eventos
   (titulo,descripcion,fecha_inicio,fecha_fin,creado_por)
   VALUES ($1,$2,$3,$4,$5)`,
  [titulo,descripcion,fecha_inicio,fecha_fin,userId]
  )
}

export const listarEventos = async ()=>{

  const {rows} = await pool.query(
    `SELECT * FROM eventos`
  )

  return rows
}