import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Dashboard({ user, onLogout }) {
  const [cvCount, setCvCount] = useState(0)

  useEffect(() => {
    const cvs = JSON.parse(localStorage.getItem(`cvs_${user.email}`) || '[]')
    setCvCount(cvs.length)
  }, [user.email])

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <h2>CV Manager</h2>
          <div className="navbar-actions">
            <span style={{ color: 'var(--text-secondary)' }}>Hola, {user.name}</span>
            <button onClick={onLogout} className="btn btn-secondary btn-small">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <h2>Panel de Control</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Bienvenido a tu gestor de currículums
          </p>

          <div className="grid">
            <div className="stat-card">
              <h3>Total de CVs</h3>
              <p>{cvCount}</p>
            </div>
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
              <h3>Usuario</h3>
              <p style={{ fontSize: '20px' }}>{user.email}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>Acciones Rápidas</h2>
          <div className="grid">
            <Link to="/cv-form" style={{ textDecoration: 'none' }}>
              <button className="btn btn-primary" style={{ width: '100%', padding: '24px' }}>
                ➕ Crear Nuevo CV
              </button>
            </Link>
            <Link to="/cv-list" style={{ textDecoration: 'none' }}>
              <button className="btn btn-outline" style={{ width: '100%', padding: '24px' }}>
                📋 Ver Mis CVs
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
