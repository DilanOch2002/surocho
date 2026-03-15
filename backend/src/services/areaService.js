import { pool } from '../config/db.js';

export const obtenerAreas = async () => {
  const { rows } = await pool.query(
    'SELECT id, codigo, nombre, activo FROM areas'
  );
  return rows;
};

export const crearArea = async ({ codigo, nombre }) => {
  const result = await pool.query(
    'INSERT INTO areas (codigo, nombre) VALUES ($1, $2) RETURNING id',
    [codigo, nombre]
  );

  return result.rows[0].id;
};

export const actualizarArea = async (id, { codigo, nombre }) => {
  await pool.query(
    'UPDATE areas SET codigo = $1, nombre = $2 WHERE id = $3',
    [codigo, nombre, id]
  );
};

export const cambiarEstadoArea = async (id, activo) => {
  await pool.query(
    'UPDATE areas SET activo = $1 WHERE id = $2',
    [activo === 1 || activo === true, id]
  );
};