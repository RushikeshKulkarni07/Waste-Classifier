import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './components/LoginPage.jsx'
import Dashboard from './components/Dashboard.jsx'
import './App.css'

const AUTH_KEY = 'waste_classifier_user'

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(AUTH_KEY))
    } catch {
      return null
    }
  })
  const [classes, setClasses] = useState([])

  useEffect(() => {
    if (!user) {
      setClasses([])
      return
    }

    fetch('/classes')
      .then((response) => response.json())
      .then((data) => {
        if (data.classes) {
          setClasses(data.classes)
        }
      })
      .catch(() => setClasses([]))
  }, [user])

  const handleLogin = (username) => {
    const nextUser = { username }
    localStorage.setItem(AUTH_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY)
    setUser(null)
    setClasses([])
  }

  return (
    <div className="app-shell">
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} user={user} />} />
        <Route
          path="/"
          element={
            user ? (
              <Dashboard user={user} onLogout={handleLogout} classes={classes} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
      </Routes>
    </div>
  )
}

export default App
