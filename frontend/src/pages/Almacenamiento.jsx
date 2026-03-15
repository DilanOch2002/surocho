import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Almacenamiento() {
  const [data, setData] = useState([])

  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          'http://localhost:3000/api/almacenamiento',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
        setData(res.data)
      } catch (error) {
        console.error(error)
      }
    }

    fetchData()
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h2>Almacenamiento de Evidencias</h2>

      {data.length === 0 && <p>No hay evidencias</p>}

      {data.map(area => (
        <div key={area.areaId} style={{ marginBottom: '30px' }}>
          <h3>Área {area.areaId}</h3>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {area.archivos.map((archivo, index) => (
              <img
                key={index}
                src={`http://localhost:3000/uploads/chat/${area.areaId}/${archivo}`}
                alt="evidencia"
                style={{ width: '150px', border: '1px solid #ccc' }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}