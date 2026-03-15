import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Calendario(){

  const [eventos,setEventos] = useState([])

  const [titulo,setTitulo] = useState('')
  const [descripcion,setDescripcion] = useState('')
  const [fechaInicio,setFechaInicio] = useState('')
  const [fechaFin,setFechaFin] = useState('')


  const cargarEventos = async () => {

    const res = await axios.get(
      'http://localhost:3000/api/eventos',
      {
        headers:{
          Authorization:'Bearer '+localStorage.getItem('token')
        }
      }
    )

    setEventos(res.data)

  }


useEffect(()=>{

  const init = async () => {
    await cargarEventos()
  }

  init()

},[])


  const crearEvento = async () => {

    await axios.post(
      'http://localhost:3000/api/eventos',
      {
        titulo,
        descripcion,
        fecha_inicio:fechaInicio,
        fecha_fin:fechaFin
      },
      {
        headers:{
          Authorization:'Bearer '+localStorage.getItem('token')
        }
      }
    )

    setTitulo('')
    setDescripcion('')
    setFechaInicio('')
    setFechaFin('')

    cargarEventos()

  }



  const eliminarEvento = async (id) => {

    await axios.delete(
      `http://localhost:3000/api/eventos/${id}`,
      {
        headers:{
          Authorization:'Bearer '+localStorage.getItem('token')
        }
      }
    )

    cargarEventos()

  }



  return(

    <div>

      <h2>Calendario de eventos</h2>


      <div style={{marginBottom:20}}>

        <input
          placeholder="Titulo"
          value={titulo}
          onChange={e=>setTitulo(e.target.value)}
        />

        <input
          placeholder="Descripcion"
          value={descripcion}
          onChange={e=>setDescripcion(e.target.value)}
        />

        <input
          type="date"
          value={fechaInicio}
          onChange={e=>setFechaInicio(e.target.value)}
        />

        <input
          type="date"
          value={fechaFin}
          onChange={e=>setFechaFin(e.target.value)}
        />

        <button onClick={crearEvento}>
          Crear evento
        </button>

      </div>


      <table border="1">

        <thead>

          <tr>
            <th>Titulo</th>
            <th>Descripcion</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th></th>
          </tr>

        </thead>

        <tbody>

          {eventos.map(e=>(
            <tr key={e.id}>

              <td>{e.titulo}</td>
              <td>{e.descripcion}</td>
              <td>{e.fecha_inicio}</td>
              <td>{e.fecha_fin}</td>

              <td>

                <button onClick={()=>eliminarEvento(e.id)}>
                  eliminar
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  )

}