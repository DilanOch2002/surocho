import { pool } from '../config/db.js'


export const obtenerEventos = async (req,res) => {

  try{

    const { rows } = await pool.query(`
      SELECT *
      FROM eventos
      ORDER BY fecha_inicio ASC
    `)

    res.json(rows)

  }catch(error){

    res.status(500).json({message:error.message})

  }

}



export const crearEvento = async (req,res) => {

  try{

    const { titulo, descripcion, fecha_inicio, fecha_fin } = req.body

    const creado_por = req.user.id

    await pool.query(
      `INSERT INTO eventos
      (titulo,descripcion,fecha_inicio,fecha_fin,creado_por)
      VALUES($1,$2,$3,$4,$5)`,
      [titulo,descripcion,fecha_inicio,fecha_fin,creado_por]
    )

    res.json({message:'Evento creado'})

  }catch(error){

    res.status(500).json({message:error.message})

  }

}



export const actualizarEvento = async (req,res) => {

  try{

    const { id } = req.params

    const { titulo, descripcion, fecha_inicio, fecha_fin } = req.body

    await pool.query(
      `UPDATE eventos
       SET titulo=$1,
           descripcion=$2,
           fecha_inicio=$3,
           fecha_fin=$4
       WHERE id=$5`,
      [titulo,descripcion,fecha_inicio,fecha_fin,id]
    )

    res.json({message:'Evento actualizado'})

  }catch(error){

    res.status(500).json({message:error.message})

  }

}



export const eliminarEvento = async (req,res) => {

  try{

    const { id } = req.params

    await pool.query(
      `DELETE FROM eventos WHERE id=$1`,
      [id]
    )

    res.json({message:'Evento eliminado'})

  }catch(error){

    res.status(500).json({message:error.message})

  }

}