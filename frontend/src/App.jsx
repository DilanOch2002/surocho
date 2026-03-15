import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import DashboardHome from './pages/DashboardHome'
import Tablero from './pages/Tablero'
import Areas from './pages/Areas'
import ChatArea from './pages/ChatArea'
import Usuarios from './pages/Usuarios'
import DocumentacionMenu from './pages/Documentacion/DocumentacionMenu'
import INE from './pages/Documentacion/INE'
import BitacoraChillers from './pages/Documentacion/BitacoraChillers'
import Almacenamiento from './pages/Almacenamiento'
import RequireRole from './components/RequireRole'
import Productividad from './pages/Productividad'
import Materiales from "./pages/Materiales";
import Herramientas from "./pages/Herramientas";
import Asistencias from './pages/Asistencias'
import Calendario from './pages/Calendario'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />}>

          <Route index element={<DashboardHome />} />

          <Route
            path="tablero"
            element={
              <RequireRole allowedRoles={['ADMIN_SISTEMA','JEFE_EMPRESA','RH','SUPERVISOR_OBRA','SUPERINTENDENTE','TECNICO']}>
                <Tablero />
              </RequireRole>
            }
          />

          <Route
            path="areas"
            element={
              <RequireRole allowedRoles={['ADMIN_SISTEMA','JEFE_EMPRESA','SUPERVISOR_OBRA','SUPERINTENDENTE','TECNICO']}>
                <Areas />
              </RequireRole>
            }
          />

          <Route
            path="areas/:areaId"
            element={
              <RequireRole allowedRoles={['ADMIN_SISTEMA','JEFE_EMPRESA','SUPERVISOR_OBRA','SUPERINTENDENTE','TECNICO']}>
                <ChatArea />
              </RequireRole>
            }
          />

          <Route
            path="usuarios"
            element={
              <RequireRole allowedRoles={['ADMIN_SISTEMA','RH']}>
                <Usuarios />
              </RequireRole>
            }
          />

          <Route
  path="documentacion"
  element={
    <RequireRole allowedRoles={[
      'ADMIN_SISTEMA',
      'JEFE_EMPRESA',
      'RH',
      'SUPERVISOR_OBRA',
      'SUPERINTENDENTE'
    ]}>
      <DocumentacionMenu />
    </RequireRole>
  }
/>

<Route
  path="documentacion/ine"
  element={
    <RequireRole allowedRoles={[
      'ADMIN_SISTEMA',
      'JEFE_EMPRESA',
      'RH',
      'SUPERVISOR_OBRA',
      'SUPERINTENDENTE'
    ]}>
      <INE />
    </RequireRole>
  }
/>

<Route
  path="documentacion/bitacora-chillers"
  element={
    <RequireRole allowedRoles={[
      'ADMIN_SISTEMA',
      'JEFE_EMPRESA',
      'RH',
      'SUPERVISOR_OBRA',
      'SUPERINTENDENTE'
    ]}>
      <BitacoraChillers />
    </RequireRole>
  }
/>

          <Route
            path="almacenamiento"
            element={
              <RequireRole allowedRoles={['ADMIN_SISTEMA']}>
                <Almacenamiento />
              </RequireRole>
            }
          />

          <Route
            path="productividad"
            element={
              <RequireRole allowedRoles={['ADMIN_SISTEMA']}>
                <Productividad />
              </RequireRole>
            }
          /> 

          <Route
            path="materiales"
            element={
              <RequireRole allowedRoles={['ADMIN_SISTEMA']}>
                <Materiales />
              </RequireRole>
            }
          /> 

          <Route
  path="herramientas"
  element={
    <RequireRole allowedRoles={['ADMIN_SISTEMA']}>
      <Herramientas />
    </RequireRole>
  }
/>

<Route
  path="asistencias"
  element={
    <RequireRole allowedRoles={['ADMIN_SISTEMA']}>
      <Asistencias />
    </RequireRole>
  }
/>

<Route
  path="calendario"
  element={
    <RequireRole allowedRoles={['ADMIN_SISTEMA']}>
      <Calendario/>
    </RequireRole>
  }
/>

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App