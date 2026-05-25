import './StatsCard.css'

function StatsCard({ classes, totalPredictions, topCategories, lastPrediction }) {
  return (
    <section className="stats-card">
      <div className="stats-header">
        <p className="eyebrow">Insights</p>
        <h2>Project metrics</h2>
      </div>

      <div className="stat-grid">
        <article className="stat-block">
          <span className="stat-number">{classes.length}</span>
          <p>Waste categories available</p>
        </article>
        <article className="stat-block">
          <span className="stat-number">{totalPredictions}</span>
          <p>Predictions made</p>
        </article>
        <article className="stat-block highlight">
          <span className="stat-number">{topCategories.length}</span>
          <p>Frequently predicted classes</p>
        </article>
      </div>

      <div className="category-list">
        <div className="category-title">Top predictions</div>
        {topCategories.length > 0 ? (
          topCategories.map(([category, count]) => (
            <div key={category} className="category-item">
              <span>{category}</span>
              <strong>{count}x</strong>
            </div>
          ))
        ) : (
          <p className="small-muted">No prediction history yet.</p>
        )}
      </div>

      {lastPrediction && (
        <div className="recent-result">
          <span>Latest result</span>
          <strong>
            {lastPrediction.category} · {lastPrediction.confidence}%
          </strong>
        </div>
      )}
    </section>
  )
}

export default StatsCard
