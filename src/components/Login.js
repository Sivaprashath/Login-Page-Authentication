import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = 'http://localhost:5001/api'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [loggedInUser, setLoggedInUser] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)
    setLoggedInUser(null)
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Login failed')
      setLoggedInUser(data.user)
      setEmail('')
      setPassword('')
    } catch (err) {
      const isFailedFetch = err.message === 'Failed to fetch'
      setMessage(
        isFailedFetch
          ? 'Cannot reach server. Start the backend: cd server && npm start'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    setLoggedInUser(null)
    setMessage('')
  }

  if (loggedInUser) {
    return (
      <div className="auth-page">
        <div className="auth-card welcome-card">
          <h1>Welcome to the login page</h1>
          <p className="welcome-text">Hello, <strong>{loggedInUser.username}</strong>!</p>
          <ul className="welcome-details">
            <li>Email: {loggedInUser.email}</li>
            <li>Age: {loggedInUser.age}</li>
            <li>Country: {loggedInUser.country}</li>
          </ul>
          <button type="button" className="btn btn-secondary" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Log in</h1>
        <p className="auth-subtitle">Sign in to your account</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Signing in...' : 'Log in'}
          </button>
        </form>
        {message && <p className="auth-message">{message}</p>}
        <p className="auth-link">
          Don&apos;t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
