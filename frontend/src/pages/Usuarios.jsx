import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:3000'
const token = localStorage.getItem('token')

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [roles, setRoles] = useState([])
  const [rolesSeleccionados, setRolesSeleccionados] = useState([])

  const [form, setForm] = useState({
    nombre: '',
    apellido_paterno: '',
    apellido_materno: '',
    fecha_nacimiento: '',
    curp: '',
    numero_imss: '',
    telefono: '',
    email: '',
    password: '',
    activo: 1,
    foto: null
  })

  const cargarUsuarios = async () => {
    const res = await axios.get(`${API_URL}/api/usuarios`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    setUsuarios(res.data)
  }

  const cargarRoles = async () => {
    const res = await axios.get(`${API_URL}/api/roles`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    setRoles(res.data)
  }

  useEffect(() => {
    cargarUsuarios()
    cargarRoles()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    Object.entries(form).forEach(([k, v]) => v !== null && formData.append(k, v))
    formData.append('roles', JSON.stringify(rolesSeleccionados))

    await fetch(`${API_URL}/api/usuarios`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    })

    setForm({
      nombre: '',
      apellido_paterno: '',
      apellido_materno: '',
      fecha_nacimiento: '',
      curp: '',
      numero_imss: '',
      telefono: '',
      email: '',
      password: '',
      activo: 1,
      foto: null
    })
    setRolesSeleccionados([])
    cargarUsuarios()
  }

  return (
    <div>
      <h2>Administración de Usuarios</h2>

      <form onSubmit={handleSubmit}>

        {/* 1️⃣ DATOS PERSONALES */}
        <h4>Datos personales</h4>

        <input placeholder="Nombre"
          value={form.nombre}
          onChange={e => setForm({ ...form, nombre: e.target.value })}
          required />

        <input placeholder="Apellido paterno"
          value={form.apellido_paterno}
          onChange={e => setForm({ ...form, apellido_paterno: e.target.value })}
          required />

        <input placeholder="Apellido materno"
          value={form.apellido_materno}
          onChange={e => setForm({ ...form, apellido_materno: e.target.value })} />

        <input type="date"
          value={form.fecha_nacimiento}
          onChange={e => setForm({ ...form, fecha_nacimiento: e.target.value })} />

        <input placeholder="CURP"
          value={form.curp}
          onChange={e => setForm({ ...form, curp: e.target.value })} />

        <input placeholder="Número IMSS"
          value={form.numero_imss}
          onChange={e => setForm({ ...form, numero_imss: e.target.value })} />

        {/* 2️⃣ CONTACTO */}
        <h4>Contacto</h4>

        <input placeholder="Teléfono"
          value={form.telefono}
          onChange={e => setForm({ ...form, telefono: e.target.value })} />

        <input type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required />

        {/* 3️⃣ SEGURIDAD Y CONTROL */}
        <h4>Seguridad y control</h4>

        <input type="password"
          placeholder="Contraseña (solo admin)"
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
          required />

        <label>Rol:</label>
       <select
  value={rolesSeleccionados[0] || ''}
  onChange={e => setRolesSeleccionados([e.target.value])}
>
  <option value="">Selecciona un rol</option>
  {roles.map(r => (
    <option key={r.id} value={r.id}>{r.nombre}</option>
  ))}
</select>

        <label>
          <input
            type="checkbox"
            checked={form.activo === 1}
            onChange={e => setForm({ ...form, activo: e.target.checked ? 1 : 0 })}
          />
          Cuenta activa
        </label>

        {/* 4️⃣ FOTO */}
        <h4>Foto</h4>

        <input type="file"
          accept="image/*"
          onChange={e => setForm({ ...form, foto: e.target.files[0] })} />

        <br />
        <button type="submit">Crear usuario</button>
      </form>

      <hr />

      <h3>Listado de Usuarios</h3>

      <table border="1">
        <thead>
          <tr>
            <th>Nombre completo</th>
            <th>Teléfono</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map(u => (
            <tr key={u.id}>
              <td>{`${u.nombre} ${u.apellido_paterno} ${u.apellido_materno || ''}`}</td>
              <td>{u.telefono}</td>
              <td>{u.email}</td>
              <td>{u.rol_nombre || 'Sin rol'}</td>
              <td>{u.activo ? 'Activo' : 'Desactivado'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}