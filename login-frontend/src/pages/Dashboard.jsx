// src/pages/Dashboard.jsx
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

export default function Dashboard() {
  const navigate = useNavigate()

  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Estado para edicion en linea
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({ nombre: '', apellido: '', usuario: '' })
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    const u = localStorage.getItem('user')
    if (u) setCurrentUser(JSON.parse(u))
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch(`${API}/users`)
      const data = await res.json()
      if (!res.ok || !data?.ok) throw new Error(data?.error || `HTTP ${res.status}`)
      setUsers(data.users || [])
    } catch (err) {
      setError(err.message || 'No se pudieron cargar los usuarios')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  const startEdit = (u) => {
    setEditingId(u.id)
    setEditForm({
      nombre: u.nombre ?? '',
      apellido: u.apellido ?? '',
      usuario: u.usuario ?? ''
    })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditForm({ nombre: '', apellido: '', usuario: '' })
  }

  const onEditChange = (e) => {
    const { name, value } = e.target
    setEditForm((prev) => ({ ...prev, [name]: value }))
  }

  const saveEdit = async (id) => {
    try {
      setSaving(true)
      setError(null)
      const res = await fetch(`${API}/update/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: editForm.nombre.trim(),
          apellido: editForm.apellido.trim(),
          usuario: editForm.usuario.trim()
        })
      })
      const data = await res.json()
      if (!res.ok || !data?.ok) throw new Error(data?.error || `HTTP ${res.status}`)
      // Actualiza en memoria sin refetch completo
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...data.user } : u))
      )
      cancelEdit()
    } catch (err) {
      setError(err.message || 'No se pudo guardar la edicion')
    } finally {
      setSaving(false)
    }
  }

  const removeUser = async (id) => {
    if (!confirm('¿Eliminar este usuario? Esta accion no se puede deshacer.')) return
    try {
      setDeletingId(id)
      setError(null)
      const res = await fetch(`${API}/delete/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (!res.ok || !data?.ok) throw new Error(data?.error || `HTTP ${res.status}`)
      setUsers((prev) => prev.filter((u) => u.id !== id))
      // Si te borras a ti mismo, cierra sesion
      if (currentUser && currentUser.id === id) logout()
    } catch (err) {
      setError(err.message || 'No se pudo eliminar el usuario')
    } finally {
      setDeletingId(null)
    }
  }

  const fmtDate = (iso) => {
    if (!iso) return ''
    try {
      return new Date(iso).toLocaleString()
    } catch {
      return iso
    }
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 m-0">Panel</h2>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary" onClick={fetchUsers} disabled={loading}>
            {loading ? 'Actualizando…' : 'Actualizar'}
          </button>
          <button className="btn btn-danger" onClick={logout}>Cerrar sesión</button>
        </div>
      </div>

      {currentUser && (
        <div className="alert alert-light border mb-4">
          <strong>Sesión:</strong> {currentUser.nombre} {currentUser.apellido} ({currentUser.usuario})
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: 70 }}>ID</th>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Usuario</th>
                  <th>Creado</th>
                  <th style={{ width: 220 }} className="text-end">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 && !loading && (
                  <tr>
                    <td colSpan="6" className="text-center py-4">Sin usuarios.</td>
                  </tr>
                )}

                {users.map((u) => {
                  const isEditing = editingId === u.id
                  return (
                    <tr key={u.id}>
                      <td>{u.id}</td>

                      <td>
                        {isEditing ? (
                          <input
                            className="form-control form-control-sm"
                            name="nombre"
                            value={editForm.nombre}
                            onChange={onEditChange}
                          />
                        ) : (
                          u.nombre || ''
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="form-control form-control-sm"
                            name="apellido"
                            value={editForm.apellido}
                            onChange={onEditChange}
                          />
                        ) : (
                          u.apellido || ''
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="form-control form-control-sm"
                            name="usuario"
                            value={editForm.usuario}
                            onChange={onEditChange}
                          />
                        ) : (
                          u.usuario || ''
                        )}
                      </td>

                      <td>{fmtDate(u.creado_en)}</td>

                      <td className="text-end">
                        {isEditing ? (
                          <div className="d-inline-flex gap-2">
                            <button
                              className="btn btn-sm btn-primary"
                              onClick={() => saveEdit(u.id)}
                              disabled={saving}
                            >
                              {saving ? 'Guardando…' : 'Guardar'}
                            </button>
                            <button
                              className="btn btn-sm btn-outline-secondary"
                              onClick={cancelEdit}
                              disabled={saving}
                            >
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          <div className="d-inline-flex gap-2">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => startEdit(u)}
                            >
                              Editar
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => removeUser(u.id)}
                              disabled={deletingId === u.id}
                            >
                              {deletingId === u.id ? 'Eliminando…' : 'Eliminar'}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
