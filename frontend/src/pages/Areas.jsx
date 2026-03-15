import { useState } from 'react'
import {
  getAreas,
  createArea,
  updateArea,
  toggleArea
} from '../services/areaService'

export default function Areas() {
  const [areas, setAreas] = useState([])
  const [form, setForm] = useState({ codigo: '', nombre: '' })
  const [editId, setEditId] = useState(null)
  const [cargado, setCargado] = useState(false)

  // 👉 carga controlada (sin useEffect)
  const cargarAreas = async () => {
    const data = await getAreas()
    setAreas(data)
    setCargado(true)
  }

  // 👉 primera render
  if (!cargado) {
    cargarAreas()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (editId) {
      await updateArea(editId, form)
      setEditId(null)
    } else {
      await createArea(form)
    }

    setForm({ codigo: '', nombre: '' })
    cargarAreas()
  }

  return (
    <div>
      <h2>Áreas</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Código"
          value={form.codigo}
          onChange={e => setForm({ ...form, codigo: e.target.value })}
          required
        />
        <input
          placeholder="Nombre"
          value={form.nombre}
          onChange={e => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <button>{editId ? 'Actualizar' : 'Crear'}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Activo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {areas.map(a => (
            <tr key={a.id}>
              <td>{a.codigo}</td>
              <td>{a.nombre}</td>
              <td>{a.activo ? 'Sí' : 'No'}</td>
              <td>
                <button onClick={() => {
                  setEditId(a.id)
                  setForm({ codigo: a.codigo, nombre: a.nombre })
                }}>
                  Editar
                </button>

                <button onClick={async () => {
                  await toggleArea(a.id, a.activo ? 0 : 1)
                  cargarAreas()
                }}>
                  {a.activo ? 'Desactivar' : 'Activar'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}