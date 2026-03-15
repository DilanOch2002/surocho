import { useEffect, useState } from 'react'

export default function Productividad() {
  const [resumen, setResumen] = useState([])
  const [historial, setHistorial] = useState([])
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!token) return

    fetch('http://localhost:3000/api/productividad', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(data => {
        setResumen(data.resumen || [])
        setHistorial(data.historial || [])
      })
  }, [token])

  return (
    <div style={{ padding: 20 }}>
      <h2>Productividad</h2>

      {/* ================= RESUMEN ================= */}
      <table border="1" cellPadding="8" style={{ marginBottom: 40 }}>
        <thead>
          <tr>
            <th>Técnico</th>
            <th>Hoy</th>
<th>Semana</th>
<th>Mes</th>
<th>6 Meses</th>
<th>Año</th>
<th>Total</th>
          </tr>
        </thead>
        <tbody>
          {resumen.map(t => (
            <tr key={t.id}>
              <td>{t.tecnico}</td>
              <td>{t.diario}</td>
<td>{t.semanal}</td>
<td>{t.mensual}</td>
<td>{t.seis_meses}</td>
<td>{t.anual}</td>
<td>{t.total}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= HISTORIAL ================= */}
     {/* ================= HISTORIAL ================= */}
<h2>Historial de Actividades Cerradas</h2>

{historial.map(a => (
  <div
    key={a.id}
    style={{
      background: '#f5f5f5',
      padding: 15,
      marginBottom: 15,
      borderRadius: 8
    }}
  >
    <strong>{a.titulo}</strong>
    <p>{a.descripcion}</p>

    <small>
      Área: {a.area || 'Sin área'} <br />
      Técnicos: {a.tecnicos || 'Sin técnicos'} <br />
      Cerrado por: {a.cerrado_por} <br />
      Fecha creación: {a.fecha_creacion ? new Date(a.fecha_creacion).toLocaleString() : 'Sin fecha'} <br />
      Fecha cierre: {a.fecha_cierre ? new Date(a.fecha_cierre).toLocaleString() : 'Sin fecha'}
    </small>
  </div>
))}
    </div>
  )
}