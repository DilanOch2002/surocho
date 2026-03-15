import { useEffect, useState } from 'react'
import axios from 'axios'

export default function DashboardHome() {

  const [asistencia,setAsistencia] = useState(null)
  const [cumpleanos,setCumpleanos] = useState([])

  const [fotoEntrada,setFotoEntrada] = useState(null)
  const [fotoSalida,setFotoSalida] = useState(null)


  const cargarDatos = async () => {

    try{

      const asistenciaRes = await axios.get(
        'http://localhost:3000/api/asistencias/hoy',
        {
          headers:{
            Authorization:'Bearer '+localStorage.getItem('token')
          }
        }
      )

      setAsistencia(asistenciaRes.data)

      const cumpleRes = await axios.get(
        'http://localhost:3000/api/usuarios/cumpleanos',
        {
          headers:{
            Authorization:'Bearer '+localStorage.getItem('token')
          }
        }
      )

      setCumpleanos(cumpleRes.data)

    }catch(err){
      console.log(err)
    }

  }


useEffect(()=>{

  async function init(){
    await cargarDatos()
  }

  init()

},[])

  const registrarEntrada = async () => {

    const form = new FormData()

    form.append('foto',fotoEntrada)

    await axios.post(
      'http://localhost:3000/api/asistencias/entrada',
      form,
      {
        headers:{
          Authorization:'Bearer '+localStorage.getItem('token')
        }
      }
    )

    cargarDatos()
  }


  const registrarSalida = async () => {

    const form = new FormData()

    form.append('foto',fotoSalida)

    await axios.post(
      'http://localhost:3000/api/asistencias/salida',
      form,
      {
        headers:{
          Authorization:'Bearer '+localStorage.getItem('token')
        }
      }
    )

    cargarDatos()
  }


  return (

    <div>

      <h2>Registro de asistencia</h2>

      <p>Entrada: {asistencia?.hora_entrada || '-'}</p>
      <p>Salida: {asistencia?.hora_salida || '-'}</p>


      <div style={{marginBottom:'10px'}}>

        <input
          type="file"
          onChange={(e)=>setFotoEntrada(e.target.files[0])}
        />

        <button
          onClick={registrarEntrada}
          disabled={asistencia?.hora_entrada}
        >
          Registrar entrada
        </button>

      </div>


      <div style={{marginBottom:'20px'}}>

        <input
          type="file"
          onChange={(e)=>setFotoSalida(e.target.files[0])}
        />

        <button
          onClick={registrarSalida}
          disabled={!asistencia?.hora_entrada || asistencia?.hora_salida}
        >
          Registrar salida
        </button>

      </div>


      <hr/>


      <h2>Cumpleaños del día</h2>

      {cumpleanos.length === 0 && (
        <p>No hay cumpleaños hoy</p>
      )}

      {cumpleanos.map(c => (
        <p key={c.id}>🎉 {c.nombre}</p>
      ))}

    </div>
  )
}