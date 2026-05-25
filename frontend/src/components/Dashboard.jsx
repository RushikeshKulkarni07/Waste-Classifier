import { useMemo, useState } from 'react'
import UploadCard from './UploadCard.jsx'
import HistoryPanel from './HistoryPanel.jsx'
import StatsCard from './StatsCard.jsx'
import './Dashboard.css'

const STORAGE_KEY = 'prediction_history'

function Dashboard({ user, onLogout, classes }) {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  })
  const [lastPrediction, setLastPrediction] = useState(null)

  const savePrediction = (prediction) => {
    const nextHistory = [prediction, ...history].slice(0, 20)
    setHistory(nextHistory)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory))
    setLastPrediction(prediction)
  }

  const clearHistory = () => {
    setHistory([])
    localStorage.removeItem(STORAGE_KEY)
  }

  const topCategories = useMemo(() => {
    const counts = history.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1
      return acc
    }, {})
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
  }, [history])

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Prediction dashboard</p>
          <h1>Welcome back, {user.username}</h1>
          <p>Upload a waste image and get fast, explainable classifier results.</p>
        </div>
        <button className="button-secondary" onClick={onLogout}>
          Sign out
        </button>
      </header>

      <section className="grid-grid">
        <div className="hero-card">
          <div className="hero-copy">
            <h2>Waste classification in one place</h2>
            <p>
              Use the React frontend to upload images, compare predictions, and review recent results.
            </p>
          </div>
          <div className="status-box">
            <span className="status-title">Available classes</span>
            <strong>{classes.length}</strong>
          </div>
        </div>

        <UploadCard onPrediction={savePrediction} />

        <StatsCard
          classes={classes}
          totalPredictions={history.length}
          topCategories={topCategories}
          lastPrediction={lastPrediction}
        />
      </section>

      <HistoryPanel history={history} onClear={clearHistory} />
    </div>
  )
}

export default Dashboard
