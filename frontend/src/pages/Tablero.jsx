import { useEffect, useState } from 'react'

const API = 'http://localhost:3000/api'

export default function Tablero() {
  const [actividades, setActividades] = useState([])
  const [archivadas, setArchivadas] = useState([])
  const [verArchivadas, setVerArchivadas] = useState(false)

  const [areas, setAreas] = useState([])
  const [tecnicos, setTecnicos] = useState([])

  const [loading, setLoading] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [editandoId, setEditandoId] = useState(null)

  const [form, setForm] = useState({
    titulo: '',
    descripcion: '',
    area_id: '',
    tecnicos: []
  })

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const roles = user.roles || []
  const esTecnico = roles.includes('TECNICO')

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  }

  // ================= CARGA INICIAL =================
  useEffect(() => {
    const cargarTodo = async () => {
      try {
        const reqs = [
          fetch(`${API}/actividades`, { headers }),
          fetch(`${API}/areas`, { headers })
        ]

        if (!esTecnico) {
          reqs.push(fetch(`${API}/actividades/tecnicos`, { headers }))
        }

        const responses = await Promise.all(reqs)

        const actividadesData = await responses[0].json()
        const areasData = await responses[1].json()

        setActividades(parseTecnicos(actividadesData))
        setAreas(areasData)

        if (!esTecnico && responses[2]) {
          const tecnicosData = await responses[2].json()
          setTecnicos(tecnicosData)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    cargarTodo()
  }, [])

  const parseTecnicos = (data) =>
    data.map(a => ({
      ...a,
      tecnicos: a.tecnicos
        ? a.tecnicos.split('|').map(t => {
            const [id, nombre] = t.split(':')
            return { id: Number(id), nombre }
          })
        : []
    }))

  const recargarActividades = async () => {
    const res = await fetch(`${API}/actividades`, { headers })
    const data = await res.json()
    setActividades(parseTecnicos(data))
  }

  const cargarArchivadas = async () => {
    const res = await fetch(`${API}/actividades/archivadas`, { headers })
    const data = await res.json()
    setArchivadas(parseTecnicos(data))
  }

  const resetForm = () => {
    setForm({
      titulo: '',
      descripcion: '',
      area_id: '',
      tecnicos: []
    })
    setEditandoId(null)
  }

  // ================= CREAR / EDITAR (NO TÉCNICO) =================
  const guardarActividad = async (e) => {
    e.preventDefault()
    if (guardando) return
    setGuardando(true)

    try {
      const url = editandoId
        ? `${API}/actividades/${editandoId}`
        : `${API}/actividades`

      await fetch(url, {
        method: editandoId ? 'PUT' : 'POST',
        headers,
        body: JSON.stringify(form)
      })

      resetForm()
      await recargarActividades()
    } catch (error) {
      console.error(error)
    } finally {
      setGuardando(false)
    }
  }

  // ================= KANBAN =================
  const moverEstado = async (id, estado) => {
    await fetch(`${API}/actividades/${id}/estado`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ estado })
    })

    recargarActividades()
  }

  // ================= ARCHIVAR / RESTAURAR =================
const archivarActividad = async (id) => {
  if (!window.confirm('¿Archivar esta actividad?')) return

  const token = localStorage.getItem('token')

  await fetch(`${API}/actividades/${id}/archivar`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    }
  })

  recargarActividades()
}

const restaurarActividad = async (id) => {

  await fetch(`${API}/actividades/${id}/restaurar`, {
    method: 'PATCH',
    headers
  })

  await recargarActividades()
  await cargarArchivadas()
}
const eliminarArchivada = async (id) => {
  if (!window.confirm('¿Eliminar definitivamente?')) return

  await fetch(`${API}/actividades/archivadas/${id}`, {
    method: 'DELETE',
    headers
  })

  await cargarArchivadas()
}

const cerrarActividad = async (id) => {
  await fetch(`${API}/actividades/${id}/cerrar`, {
    method: 'PATCH',
    headers
  })

  await recargarActividades()
}


  const cargarParaEditar = (a) => {
    setForm({
      titulo: a.titulo,
      descripcion: a.descripcion,
      area_id: a.area_id || '',
      tecnicos: a.tecnicos.map(t => t.id)
    })
    setEditandoId(a.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) return <p>Cargando tablero...</p>

  const columnas = {
    pendiente: actividades.filter(a => a.estado === 'pendiente'),
    proceso: actividades.filter(a => a.estado === 'proceso'),
    terminado: actividades.filter(a => a.estado === 'terminado')
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Tablón de Actividades</h2>

      {!esTecnico && (
        <button onClick={async () => {
          if (!verArchivadas) await cargarArchivadas()
          setVerArchivadas(!verArchivadas)
        }}>
          {verArchivadas ? 'Volver al tablero' : 'Ver archivadas'}
        </button>
      )}

      <br /><br />

      {/* FORMULARIO ADMIN */}
      {!esTecnico && !verArchivadas && (
        <form onSubmit={guardarActividad} style={{ marginBottom: 30 }}>
          <input
            placeholder="Título"
            value={form.titulo}
            onChange={e => setForm({ ...form, titulo: e.target.value })}
            required
          /><br />

          <textarea
            placeholder="Descripción"
            value={form.descripcion}
            onChange={e => setForm({ ...form, descripcion: e.target.value })}
            required
          /><br />

          <select
            value={form.area_id}
            onChange={e => setForm({ ...form, area_id: e.target.value })}
          >
            <option value="">Sin área</option>
            {areas.map(a => (
              <option key={a.id} value={a.id}>{a.nombre}</option>
            ))}
          </select><br />

          <select
            multiple
            value={form.tecnicos}
            onChange={e =>
              setForm({
                ...form,
                tecnicos: Array.from(e.target.selectedOptions, o => Number(o.value))
              })
            }
          >
            {tecnicos.map(t => (
              <option key={t.id} value={t.id}>{t.nombre}</option>
            ))}
          </select><br />

          <button type="submit">
            {editandoId ? 'Actualizar' : 'Crear'}
          </button>
        </form>
      )}

      {/* ARCHIVADAS */}
      {verArchivadas ? (
  archivadas.map(a => (
    <div key={a.id} style={{ marginBottom: 10 }}>
      <strong>{a.titulo}</strong>
      <br />
      <button onClick={() => restaurarActividad(a.id)}>
        Usar (crear pendiente)
      </button>
      <button onClick={() => eliminarArchivada(a.id)}>
  Eliminar definitivamente
</button>
    </div>
  ))
      ) : (
        <div style={{ display: 'flex', gap: 20 }}>
          {Object.entries(columnas).map(([estado, items]) => (
            <div key={estado} style={{ flex: 1, background: '#eee', padding: 10 }}>
              <h3>{estado.toUpperCase()}</h3>

              {items.map(a => {
                const asignado = a.tecnicos.some(t => t.id === user.id)

                return (
                  <div key={a.id} style={{ background: '#fff', padding: 10, marginBottom: 10 }}>
                    <strong>{a.titulo}</strong>
                    <p>{a.descripcion}</p>

                    <small>
                      Área: {a.area || 'Sin área'}<br />
                      Técnicos: {a.tecnicos.map(t => t.nombre).join(', ') || 'Sin asignar'}
                    </small>

                    {asignado && (
                      <>
                        {a.estado === 'pendiente' && (
                          <button onClick={() => moverEstado(a.id, 'proceso')}>
                            Pasar a proceso
                          </button>
                        )}
                        {a.estado === 'proceso' && (
                          <button onClick={() => moverEstado(a.id, 'terminado')}>
                            Pasar a terminado
                          </button>
                        )}
                      </>
                    )}

                    {!esTecnico && (
                      <>
                        <br />
                        <button onClick={() => cargarParaEditar(a)}>Editar</button>
                        <button onClick={() => archivarActividad(a.id)}>Archivar</button>
                        <button onClick={() => cerrarActividad(a.id)}>
  Cerrar actividad
</button>
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}