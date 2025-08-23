// Login.jsx
import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const successMsg = location.state?.registeredOk; // mensaje tras registrarse

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      setLoading(true);

      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, contrasena }),
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `HTTP ${res.status}`);
      }

      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Error de conexión o credenciales inválidas.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <form onSubmit={handleSubmit} noValidate>
        <h1 className="h4 mb-3">Iniciar sesión</h1>

        {successMsg && <div className="alert alert-success">{successMsg}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input
            className="form-control"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            autoComplete="username"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            className="form-control"
            type="password"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            autoComplete="current-password"
          />
        </div>

        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Ingresando…' : 'Entrar'}
          </button>
          <Link className="btn btn-outline-secondary" to="/register">
            Crear cuenta
          </Link>
        </div>
      </form>
    </div>
  );
}
