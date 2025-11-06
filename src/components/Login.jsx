import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Obtener usuarios del localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]')

    // Buscar usuario
    const user = users.find(u => u.email === email && u.password === password)

    if (user) {
      onLogin({ email: user.email, name: user.name })
    } else {
      setError('Email o contraseña incorrectos')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Iniciar Sesión</h1>
        <p>Accede a tu gestor de currículums</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Iniciar Sesión
          </button>
        </form>

        <div className="text-center">
          ¿No tienes cuenta? <Link to="/register" className="link">Regístrate aquí</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
