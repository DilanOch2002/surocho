import { Link } from "react-router-dom"

export default function DocumentacionMenu() {
  return (
    <div style={{ padding: 20 }}>

      <h2>Formatos</h2>

      <ul>
        <li><Link to="/dashboard/documentacion/bitacora-chillers">Formato Bitacora Chillers</Link></li>
        <li><Link to="/documentacion/planning-manto">Formato Planning Manto</Link></li>
        <li><Link to="/documentacion/consumibles">Formato Consumibles</Link></li>
        <li><Link to="/documentacion/villas">Formato Villas</Link></li>
        <li><Link to="/documentacion/chiller-midea">Formato Chiller Midea</Link></li>
        <li><Link to="/documentacion/manto-hotel">Manto Hotel</Link></li>
        <li><Link to="/documentacion/manto-lobby">Mantto Lobby</Link></li>
        <li><Link to="/documentacion/evap-fancoil">Mantto Evap Tipo Fancoil y Cassettes</Link></li>
        <li><Link to="/documentacion/reporte-incidencias">Reporte de incidencias</Link></li>
      </ul>


      <h2>Reportes Fotográficos</h2>

      <ul>
        <li><Link to="/documentacion/rf-chillers">Reporte Fotografico Chillers y Bombas</Link></li>
        <li><Link to="/documentacion/rf-umas">Reporte Fotografico UMA´S y Extractores</Link></li>
        <li><Link to="/documentacion/rf-vrv">Reporte Fotografico VRV</Link></li>
        <li><Link to="/documentacion/rf-evap">Reporte Fotografico Evap FC y Cassettes</Link></li>
        <li><Link to="/documentacion/rf-apoyo">Reporte Fotografico Actividades de Apoyo</Link></li>
        <li><Link to="/documentacion/rf-mejoras">Reporte de Mejoras Seguimiento</Link></li>
        <li><Link to="/dashboard/documentacion/ine">INE</Link></li>
      </ul>

    </div>
  )
}