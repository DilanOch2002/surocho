import { pool } from "../config/db.js";

/* ============================= */
/* OBTENER HERRAMIENTAS */
/* ============================= */

export const getHerramientas = async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT * FROM herramientas ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Error obteniendo herramientas"
    });

  }

};


/* ============================= */
/* CREAR HERRAMIENTA */
/* ============================= */

export const createHerramienta = async (req, res) => {

  try {

    const {
      codigo,
      descripcion,
      modelo,
      marca,
      unidad,
      observaciones
    } = req.body;

    const foto = req.file ? req.file.filename : null;

    await pool.query(

      `INSERT INTO herramientas
      (codigo, descripcion, modelo, marca, unidad, observaciones, foto)
      VALUES ($1,$2,$3,$4,$5,$6,$7)`,

      [
        codigo,
        descripcion,
        modelo,
        marca,
        unidad,
        observaciones,
        foto
      ]

    );

    res.json({
      message: "Herramienta creada correctamente"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Error creando herramienta"
    });

  }

};


/* ============================= */
/* ELIMINAR HERRAMIENTA */
/* ============================= */

export const deleteHerramienta = async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      "DELETE FROM herramientas WHERE id = $1",
      [id]
    );

    res.json({
      message: "Herramienta eliminada"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Error eliminando herramienta"
    });

  }

};