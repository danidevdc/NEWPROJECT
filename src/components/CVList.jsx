import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { generatePDF, generateWordDoc } from '../utils/documentGenerator'

function CVList({ user }) {
  const [cvs, setCvs] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadCVs()
  }, [user.email])

  const loadCVs = () => {
    const savedCvs = JSON.parse(localStorage.getItem(`cvs_${user.email}`) || '[]')
    setCvs(savedCvs)
  }

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este CV?')) {
      const updatedCvs = cvs.filter(cv => cv.id !== id)
      localStorage.setItem(`cvs_${user.email}`, JSON.stringify(updatedCvs))
      setCvs(updatedCvs)
    }
  }

  const handleDownloadPDF = async (cv, colorMode) => {
    setLoading(true)
    try {
      await generatePDF(cv, colorMode)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error al generar el PDF')
    }
    setLoading(false)
  }

  const handleDownloadWord = async (cv, colorMode) => {
    setLoading(true)
    try {
      await generateWordDoc(cv, colorMode)
    } catch (error) {
      console.error('Error generating Word:', error)
      alert('Error al generar el documento Word')
    }
    setLoading(false)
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
            <Link to="/cv-form">
              <button className="btn btn-primary btn-small">
                ➕ Nuevo CV
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container">
        <div className="card">
          <h2>Mis Currículums</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Total: {cvs.length} currículum{cvs.length !== 1 ? 's' : ''}
          </p>

          {loading && (
            <div className="alert alert-success">
              Generando documento...
            </div>
          )}

          {cvs.length === 0 ? (
            <div className="empty-state">
              <p style={{ fontSize: '18px', marginBottom: '20px' }}>
                No tienes ningún CV guardado
              </p>
              <Link to="/cv-form">
                <button className="btn btn-primary">
                  Crear tu primer CV
                </button>
              </Link>
            </div>
          ) : (
            <div className="cv-list">
              {cvs.map(cv => (
                <div key={cv.id} className="cv-item">
                  <div className="cv-item-info">
                    <h3>{cv.nombre}</h3>
                    <p>{cv.email} • {cv.telefono}</p>
                    <p style={{ fontSize: '12px', marginTop: '4px' }}>
                      Creado: {new Date(cv.fecha).toLocaleDateString('es-ES')}
                    </p>
                  </div>
                  <div className="cv-item-actions">
                    <button
                      onClick={() => handleDownloadPDF(cv, 'color')}
                      className="btn btn-primary btn-small"
                      disabled={loading}
                    >
                      📄 PDF Color
                    </button>
                    <button
                      onClick={() => handleDownloadPDF(cv, 'bw')}
                      className="btn btn-secondary btn-small"
                      disabled={loading}
                    >
                      📄 PDF B/N
                    </button>
                    <button
                      onClick={() => handleDownloadWord(cv, 'color')}
                      className="btn btn-success btn-small"
                      disabled={loading}
                    >
                      📝 Word Color
                    </button>
                    <button
                      onClick={() => handleDownloadWord(cv, 'bw')}
                      className="btn btn-secondary btn-small"
                      disabled={loading}
                    >
                      📝 Word B/N
                    </button>
                    <button
                      onClick={() => handleDelete(cv.id)}
                      className="btn btn-danger btn-small"
                      disabled={loading}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CVList
