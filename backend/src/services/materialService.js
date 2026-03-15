import { pool } from '../config/db.js'

export const getMateriales = async () => {
  const { rows } = await pool.query('SELECT * FROM materiales ORDER BY id DESC')
  return rows
}

export const getMaterial = async (id) => {
  const { rows } = await pool.query(
    'SELECT * FROM materiales WHERE id = $1',
    [id]
  )
  return rows[0]
}

export const createMaterial = async (data) => {
  const { codigo_herramienta, descripcion, modelo, marca, unidad, observaciones, foto } = data

  const { rows } = await pool.query(
    `INSERT INTO materiales 
    (codigo_herramienta, descripcion, modelo, marca, unidad, observaciones, foto)
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING *`,
    [codigo_herramienta, descripcion, modelo, marca, unidad, observaciones, foto]
  )

  return rows[0]
}

export const updateMaterial = async (id, data) => {
  const { codigo_herramienta, descripcion, modelo, marca, unidad, observaciones, foto } = data

  const { rows } = await pool.query(
    `UPDATE materiales SET
      codigo_herramienta=$1,
      descripcion=$2,
      modelo=$3,
      marca=$4,
      unidad=$5,
      observaciones=$6,
      foto=$7
    WHERE id=$8
    RETURNING *`,
    [codigo_herramienta, descripcion, modelo, marca, unidad, observaciones, foto, id]
  )

  return rows[0]
}

export const deleteMaterial = async (id) => {
  await pool.query('DELETE FROM materiales WHERE id=$1', [id])
}