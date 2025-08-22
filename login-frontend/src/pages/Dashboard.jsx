import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const u = localStorage.getItem('user')
    if (u) setUser(JSON.parse(u))
  }, [])

  const logout = () => {
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">Panel</h2>
              {user ? (
                <>
                  <p className="mb-1"><strong>ID:</strong> {user.id}</p>
                  <p className="mb-1"><strong>Nombre:</strong> {user.nombre} {user.apellido}</p>
                  <p className="mb-3"><strong>Usuario:</strong> {user.usuario}</p>

                  <div className="d-flex gap-2">
                    <button className="btn btn-outline-secondary" onClick={() => navigate('/login')}>Ir a Login</button>
                    <button className="btn btn-danger" onClick={logout}>Cerrar sesión</button>
                  </div>
                </>
              ) : (
                <p>No hay usuario cargado.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
