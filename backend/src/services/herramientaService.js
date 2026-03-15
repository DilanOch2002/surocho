import { pool } from '../config/db.js'

export const getHerramientas = async () => {
  const { rows } = await pool.query(
    'SELECT * FROM herramientas ORDER BY id DESC'
  )
  return rows
}

export const createHerramienta = async (data) => {

  const {
    codigo,
    descripcion,
    modelo,
    marca,
    unidad,
    observaciones,
    foto
  } = data

  const { rows } = await pool.query(
    `INSERT INTO herramientas
    (codigo, descripcion, modelo, marca, unidad, observaciones, foto)
    VALUES ($1,$2,$3,$4,$5,$6,$7)
    RETURNING *`,
    [codigo, descripcion, modelo, marca, unidad, observaciones, foto]
  )

  return rows[0]
}

export const updateHerramienta = async (id, data) => {

  const {
    codigo,
    descripcion,
    modelo,
    marca,
    unidad,
    observaciones,
    foto
  } = data

  const { rows } = await pool.query(
    `UPDATE herramientas SET
      codigo=$1,
      descripcion=$2,
      modelo=$3,
      marca=$4,
      unidad=$5,
      observaciones=$6,
      foto=$7
    WHERE id=$8
    RETURNING *`,
    [codigo, descripcion, modelo, marca, unidad, observaciones, foto, id]
  )

  return rows[0]
}

export const deleteHerramienta = async (id) => {
  await pool.query('DELETE FROM herramientas WHERE id=$1', [id])
}