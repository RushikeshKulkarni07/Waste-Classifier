import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginPage.css'

const VALID_USER = {
  username: 'admin',
  password: 'waste123'
}

function LoginPage({ onLogin, user }) {
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (username.trim() === VALID_USER.username && password === VALID_USER.password) {
      onLogin(username.trim())
      // navigate to dashboard immediately after login
      navigate('/')
      return
    }
    setError('Invalid username or password. Use admin / waste123')
  }

  if (user) {
    return null
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-hero">
          <h1>Waste Classifier</h1>
          <p>Login to upload an image, view model predictions, and track your prediction history.</p>
          <div className="feature-grid">
            <div>
              <strong>Secure access</strong>
              <p>Simple login flow for your project demo.</p>
            </div>
            <div>
              <strong>Smart analytics</strong>
              <p>Track past predictions and score trends.</p>
            </div>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Sign in</h2>
          <label>
            Username
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && <div className="alert">{error}</div>}
          <button className="button-primary" type="submit">
            Continue
          </button>
          <p className="hint">Demo credentials: <strong>admin / waste123</strong></p>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
