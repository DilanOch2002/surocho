import { Navigate } from 'react-router-dom'

export default function RequireRole({ allowedRoles, children }) {
  const user = JSON.parse(localStorage.getItem('user'))

  if (!user) {
    return <Navigate to="/" replace />
  }

  const hasRole = user.roles.some(role => allowedRoles.includes(role))

  if (!hasRole) {
    return <Navigate to="/dashboard/tablero" replace />
  }

  return children
}