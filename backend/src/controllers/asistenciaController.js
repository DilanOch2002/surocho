import { pool } from '../config/db.js'


export const obtenerHoy = async (req,res) => {

  const usuario = req.user.id

  const { rows } = await pool.query(

`SELECT hora_entrada,hora_salida
FROM asistencias
WHERE usuario_id=$1
AND fecha=CURRENT_DATE`,

[usuario]

)

res.json(rows[0] || {})

}



export const registrarEntrada = async (req,res) => {

const usuario = req.user.id

const foto = req.file?.path

await pool.query(

`INSERT INTO asistencias
(usuario_id,fecha,hora_entrada,foto_entrada)
VALUES($1,CURRENT_DATE,NOW(),$2)`,

[usuario,foto]

)

res.json({message:'Entrada registrada'})

}



export const registrarSalida = async (req,res) => {

const usuario = req.user.id

const foto = req.file?.path

await pool.query(

`UPDATE asistencias
SET hora_salida=NOW(),
foto_salida=$1
WHERE usuario_id=$2
AND fecha=CURRENT_DATE`,

[foto,usuario]

)

res.json({message:'Salida registrada'})

}



export const obtenerAdmin = async (req,res) => {

const { rows } = await pool.query(

`SELECT
u.nombre,
a.hora_entrada,
a.hora_salida,
a.foto_entrada,
a.foto_salida
FROM asistencias a
JOIN usuarios u ON u.id=a.usuario_id
WHERE a.fecha=CURRENT_DATE`

)

res.json(rows)

}