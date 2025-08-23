// Register.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    usuario: '',
    contrasena: '',
    confirmar: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    // Validaciones rapidas en cliente
    const u = form.usuario.trim()
    const p = form.contrasena.trim()
    if (!u || !p) {
      setError('Usuario y contraseña son obligatorios')
      return
    }
    if (p.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres')
      return
    }
    if (p !== form.confirmar.trim()) {
      setError('Las contraseñas no coinciden')
      return
    }

    try {
      setLoading(true)

      const res = await fetch(`${API}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: form.nombre.trim() || null,
          apellido: form.apellido.trim() || null,
          usuario: u,
          contrasena: p
        })
      })

      const data = await res.json()
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `HTTP ${res.status}`)
      }

      // Opciones: (a) iniciar sesion automaticamente, (b) redirigir al login
      // Aqui redirigimos al login con un mensajito
      navigate('/login', {
        replace: true,
        state: { registeredOk: `Usuario ${data.user.usuario} creado correctamente, ahora inicia sesion.` }
      })
    } catch (err) {
      setError(err.message || 'No se pudo registrar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-5">
      <form onSubmit={handleSubmit} noValidate>
        <h1 className="h4 mb-3">Crear cuenta</h1>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row">
          <div className="mb-3 col-md-6">
            <label className="form-label">Nombre (opcional)</label>
            <input
              className="form-control"
              name="nombre"
              value={form.nombre}
              onChange={onChange}
            />
          </div>
          <div className="mb-3 col-md-6">
            <label className="form-label">Apellido (opcional)</label>
            <input
              className="form-control"
              name="apellido"
              value={form.apellido}
              onChange={onChange}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input
            className="form-control"
            name="usuario"
            autoComplete="username"
            value={form.usuario}
            onChange={onChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            className="form-control"
            type="password"
            name="contrasena"
            autoComplete="new-password"
            value={form.contrasena}
            onChange={onChange}
            required
          />
          <div className="form-text">Minimo 6 caracteres.</div>
        </div>

        <div className="mb-4">
          <label className="form-label">Confirmar Contraseña</label>
          <input
            className="form-control"
            type="password"
            name="confirmar"
            autoComplete="new-password"
            value={form.confirmar}
            onChange={onChange}
            required
          />
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Creando…' : 'Registrarme'}
          </button>
          <Link className="btn btn-outline-secondary" to="/login">
            Volver a Login
          </Link>
        </div>
      </form>
    </div>
  )
}
