import { NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getAreas } from '../services/areaApi'

export default function Sidebar() {

  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))
  const roles = user?.roles || []

  const [areas,setAreas] = useState([])
  const [open,setOpen] = useState(false)
  const [isMobile,setIsMobile] = useState(window.innerWidth < 768)

  useEffect(()=>{

    const resize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', resize)

    return () => window.removeEventListener('resize', resize)

  },[])


  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/',{replace:true})
  }


  useEffect(()=>{

    const cargarAreas = async () =>{

      try{
        const data = await getAreas()
        setAreas(data.filter(a=>a.activo))
      }catch(e){
        console.log(e)
      }

    }

    cargarAreas()

  },[])


  const puedeGestionarAreas =
  roles.includes('ADMIN_SISTEMA') ||
  roles.includes('JEFE_EMPRESA') ||
  roles.includes('SUPERVISOR_OBRA') ||
  roles.includes('SUPERINTENDENTE')

  const puedeVerChats =
  puedeGestionarAreas ||
  roles.includes('TECNICO')

  const puedeVerAsistencias =
  roles.includes('ADMIN_SISTEMA') ||
  roles.includes('RH') ||
  roles.includes('JEFE_EMPRESA')

  return (

    <>
    
    {isMobile && (
      <button
        onClick={()=>setOpen(!open)}
        style={{
          position:'fixed',
          top:'10px',
          left:'10px',
          zIndex:1000
        }}
      >
        ☰
      </button>
    )}

    <aside
      style={{
        width:'220px',
        padding:'1rem',
        background:'#f2f2f2',
        display:'flex',
        flexDirection:'column',
        justifyContent:'space-between',
        position: isMobile ? 'fixed' : 'relative',
        height:'100vh',
        transform: isMobile ? (open ? 'translateX(0)' : 'translateX(-100%)') : 'none',
        transition:'0.3s'
      }}
    >

      <div>

        <h3>AIRSUR</h3>

        <nav
          style={{
            display:'flex',
            flexDirection:'column',
            gap:'10px'
          }}
        >

          <NavLink to="/dashboard">Inicio</NavLink>

          <NavLink to="/dashboard/tablero">Tablero</NavLink>

          {puedeGestionarAreas && (
            <NavLink to="/dashboard/areas">Áreas</NavLink>
          )}

          {puedeVerChats && (

            <div style={{marginLeft:'10px'}}>

              {areas.map(area => (

                <NavLink
                  key={area.id}
                  to={`/dashboard/areas/${area.id}`}
                >
                  💬 {area.nombre}
                </NavLink>

              ))}

            </div>

          )}

          {(roles.includes('ADMIN_SISTEMA') || roles.includes('RH')) && (
            <NavLink to="/dashboard/usuarios">Usuarios</NavLink>
          )}

          {puedeVerAsistencias && (
            <NavLink to="/dashboard/asistencias">Asistencias</NavLink>
          )}

          {roles.includes('ADMIN_SISTEMA') && (
            <>
              <NavLink to="/dashboard/documentacion">Documentación</NavLink>
              <NavLink to="/dashboard/almacenamiento">Almacenamiento</NavLink>
              <NavLink to="/dashboard/productividad">Productividad</NavLink>
              <NavLink to="/dashboard/materiales">Materiales</NavLink>
              <NavLink to="/dashboard/herramientas">Herramientas</NavLink>
              <NavLink to="/dashboard/calendario">Calendario</NavLink>
            </>
          )}

        </nav>

      </div>

      <button onClick={logout}>
        Cerrar sesión
      </button>

    </aside>

    </>
  )
}