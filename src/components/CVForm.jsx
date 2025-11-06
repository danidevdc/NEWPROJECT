import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function CVForm({ user }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    resumen: '',
    experiencia: '',
    educacion: '',
    habilidades: '',
    idiomas: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Crear CV con fecha
    const cv = {
      id: Date.now(),
      ...formData,
      fecha: new Date().toISOString(),
      userEmail: user.email
    }

    // Guardar en localStorage
    const cvs = JSON.parse(localStorage.getItem(`cvs_${user.email}`) || '[]')
    cvs.push(cv)
    localStorage.setItem(`cvs_${user.email}`, JSON.stringify(cvs))

    // Redirigir a la lista
    navigate('/cv-list')
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-content">
          <h2>CV Manager</h2>
          <div className="navbar-actions">
            <Link to="/dashboard">
              <button className="btn btn-secondary btn-small">
                ← Volver al Dashboard
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <h2>Crear Nuevo Currículum</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Completa el formulario para crear tu CV
          </p>

          <form onSubmit={handleSubmit}>
            <h3 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>
              Información Personal
            </h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nombre">Nombre completo *</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="telefono">Teléfono *</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="direccion">Dirección</label>
                <input
                  type="text"
                  id="direccion"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="resumen">Resumen Profesional *</label>
              <textarea
                id="resumen"
                name="resumen"
                value={formData.resumen}
                onChange={handleChange}
                placeholder="Breve descripción sobre ti y tu trayectoria profesional..."
                required
              />
            </div>

            <h3 style={{ marginTop: '30px', marginBottom: '16px', color: 'var(--primary-color)' }}>
              Experiencia y Educación
            </h3>

            <div className="form-group">
              <label htmlFor="experiencia">Experiencia Laboral *</label>
              <textarea
                id="experiencia"
                name="experiencia"
                value={formData.experiencia}
                onChange={handleChange}
                placeholder="Empresa 1 - Cargo (2020-2023)&#10;- Responsabilidad 1&#10;- Responsabilidad 2&#10;&#10;Empresa 2 - Cargo (2018-2020)&#10;..."
                required
                style={{ minHeight: '150px' }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="educacion">Educación *</label>
              <textarea
                id="educacion"
                name="educacion"
                value={formData.educacion}
                onChange={handleChange}
                placeholder="Universidad - Título (2014-2018)&#10;Certificaciones relevantes..."
                required
              />
            </div>

            <h3 style={{ marginTop: '30px', marginBottom: '16px', color: 'var(--primary-color)' }}>
              Habilidades e Idiomas
            </h3>

            <div className="form-group">
              <label htmlFor="habilidades">Habilidades *</label>
              <textarea
                id="habilidades"
                name="habilidades"
                value={formData.habilidades}
                onChange={handleChange}
                placeholder="JavaScript, React, Node.js, Python, Git, etc."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="idiomas">Idiomas</label>
              <textarea
                id="idiomas"
                name="idiomas"
                value={formData.idiomas}
                onChange={handleChange}
                placeholder="Español (Nativo)&#10;Inglés (Avanzado)&#10;Francés (Intermedio)"
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '30px' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                💾 Guardar Currículum
              </button>
              <Link to="/dashboard" style={{ flex: 1 }}>
                <button type="button" className="btn btn-secondary" style={{ width: '100%' }}>
                  Cancelar
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CVForm
