import { useEffect, useState } from 'react'
import axios from 'axios'

export default function INE() {
  const [usuarios, setUsuarios] = useState([])
  const token = localStorage.getItem('token')

  // ===============================
  // CARGAR USUARIOS
  // ===============================
  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const res = await axios.get(
          'http://localhost:3000/api/documentacion/usuarios',
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        )

        setUsuarios(res.data)

      } catch (error) {
        console.error('Error cargando usuarios:', error)
      }
    }

    cargarUsuarios()
  }, [token])


  // ===============================
  // DESCARGAR PDF
  // ===============================
  const descargarINE = async (id) => {
    try {

      const response = await axios.get(
        `http://localhost:3000/api/documentacion/usuarios/${id}/ine`,
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob'
        }
      )

      const file = new Blob([response.data], { type: 'application/pdf' })

      const url = window.URL.createObjectURL(file)

      const link = document.createElement('a')
      link.href = url
      link.download = `INE_${id}.pdf`

      document.body.appendChild(link)
      link.click()

      link.remove()
      window.URL.revokeObjectURL(url)

    } catch (error) {
      console.error('Error descargando PDF:', error)
    }
  }


  return (
    <div style={{ padding: '20px' }}>
      <h2>Formato Identificación</h2>

      {usuarios.map((u) => (
        <div
          key={u.id}
          style={{
            border: '1px solid #ccc',
            padding: '15px',
            marginBottom: '15px',
            borderRadius: '8px',
            background: '#f9f9f9',
            maxWidth: '500px'
          }}
        >

          {/* FOTO */}
          {u.foto && (
            <img
              src={`http://localhost:3000/${u.foto}`}
              alt="foto"
              width="100"
              style={{ marginBottom: '10px', display: 'block' }}
            />
          )}

          {/* DATOS */}
          <p><strong>Nombre:</strong> {u.nombre}</p>
          <p><strong>Apellido Paterno:</strong> {u.apellido_paterno}</p>
          <p><strong>Apellido Materno:</strong> {u.apellido_materno}</p>
          <p><strong>Fecha Nacimiento:</strong> {u.fecha_nacimiento}</p>
          <p><strong>CURP:</strong> {u.curp}</p>
          <p><strong>Número IMSS:</strong> {u.numero_imss}</p>

          <button
            onClick={() => descargarINE(u.id)}
            style={{
              marginTop: '10px',
              padding: '8px 12px',
              cursor: 'pointer'
            }}
          >
            Descargar INE
          </button>

        </div>
      ))}
    </div>
  )
}