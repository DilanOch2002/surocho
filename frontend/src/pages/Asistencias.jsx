import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Asistencias(){

  const [data,setData] = useState([])

  useEffect(()=>{

    axios.get(
      'http://localhost:3000/api/asistencias/admin',
      {
        headers:{
          Authorization:'Bearer '+localStorage.getItem('token')
        }
      }
    )
    .then(res => setData(res.data))
    .catch(err => console.log(err))

  },[])

  return(

    <div>

      <h2>Asistencias del día</h2>

      <table border="1">

        <thead>

          <tr>
            <th>Técnico</th>
            <th>Entrada</th>
            <th>Salida</th>
            <th>Foto Entrada</th>
            <th>Foto Salida</th>
          </tr>

        </thead>

        <tbody>

          {data.map((a,i)=>(

            <tr key={i}>

              <td>{a.nombre}</td>
              <td>{a.hora_entrada}</td>
              <td>{a.hora_salida}</td>

              <td>
                {a.foto_entrada && (
                  <img
                    src={`http://localhost:3000/${a.foto_entrada}`}
                    width="80"
                  />
                )}
              </td>

              <td>
                {a.foto_salida && (
                  <img
                    src={`http://localhost:3000/${a.foto_salida}`}
                    width="80"
                  />
                )}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  )
}