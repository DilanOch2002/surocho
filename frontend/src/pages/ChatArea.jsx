import { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const ChatArea = () => {
  const { areaId } = useParams()

  const [mensajes, setMensajes] = useState([])
  const [nuevoMensaje, setNuevoMensaje] = useState('')
  const [imagen, setImagen] = useState(null)
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token')

  useEffect(() => {
    const fetchMensajes = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/chat-area/${areaId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
        setMensajes(res.data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchMensajes()
  }, [areaId])

  const enviarMensaje = async (e) => {
    e.preventDefault()
    if (!nuevoMensaje.trim() && !imagen) return

    try {
      const formData = new FormData()
      formData.append('mensaje', nuevoMensaje)
      if (imagen) formData.append('imagen', imagen)

      const res = await axios.post(
        `http://localhost:3000/api/chat-area/${areaId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMensajes([...mensajes, res.data])
      setNuevoMensaje('')
      setImagen(null)
    } catch (error) {
      console.error(error)
    }
  }

  if (loading) return <p>Cargando chat...</p>

  return (
    <div style={{ padding: '20px' }}>
      <h2>Chat del Área {areaId}</h2>

      <div
        style={{
          border: '1px solid #ccc',
          padding: '10px',
          height: '350px',
          overflowY: 'auto',
          marginBottom: '15px'
        }}
      >
        {mensajes.length === 0 && <p>No hay mensajes</p>}

        {mensajes.map((msg) => (
          <div key={msg.id} style={{ marginBottom: '15px' }}>

            {/* Header con nombre y fecha */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <strong>
                {msg.nombre} {msg.apellido_paterno}
              </strong>

              <small style={{ color: 'gray' }}>
                {new Date(msg.created_at).toLocaleString('es-MX', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </small>
            </div>

            {/* Mensaje */}
            {msg.mensaje && (
              <p style={{ margin: '5px 0' }}>{msg.mensaje}</p>
            )}

            {/* Imagen */}
            {msg.imagen && (
              <img
                src={`http://localhost:3000/uploads/chat/${areaId}/${msg.imagen}`}
                alt="imagen"
                style={{ 
                  maxWidth: '200px',
                  borderRadius: '6px',
                  marginTop: '5px'
                }}
              />
            )}

          </div>
        ))}
      </div>

      <form onSubmit={enviarMensaje}>
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          value={nuevoMensaje}
          onChange={(e) => setNuevoMensaje(e.target.value)}
          style={{ width: '60%', padding: '8px', marginRight: '10px' }}
        />

        <input
          type="file"
          onChange={(e) => setImagen(e.target.files[0])}
          style={{ marginRight: '10px' }}
        />

        <button type="submit">Enviar</button>
      </form>
    </div>
  )
}

export default ChatArea