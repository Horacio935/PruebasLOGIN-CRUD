import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const userJSON = localStorage.getItem('user')
  const user = userJSON ? JSON.parse(userJSON) : null

  if (!user) {
    return <Navigate to="/login" replace />
  }
  return children
}
