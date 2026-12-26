import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError(null)

    // Try server login endpoint first (if implemented)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })

      if (res.ok) {
        const data = await res.json()
        if (data?.token) {
          localStorage.setItem('jwt', data.token)
          navigate('/blog/new')
          return
        }
      }
    } catch {
      // ignore network errors, fall back to dev-password below
    }

    // Fallback: simple client-side dev password (not secure)
    if (password === 'dev-password') {
      localStorage.setItem('admin-auth', '1')
      navigate('/blog/new')
      return
    }

    setError('Invalid credentials')
  }

  return (
    <div className="blog-admin">
      <h1>Sign in</h1>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={submit}>
        <div>
          <label>Username</label><br />
          <input value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div>
          <label>Password</label><br />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div style={{ marginTop: 12 }}>
          <button type="submit" className="primary">Sign in</button>
        </div>
      </form>
    </div>
  )
}
