import { Navigate, Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

export default function Dashboard() {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/" replace />
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ padding: '1rem', flex: 1 }}>
        <Outlet />
      </main>
    </div>
  )
}