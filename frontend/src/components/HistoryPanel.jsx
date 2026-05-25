import './HistoryPanel.css'

function HistoryPanel({ history, onClear }) {
  return (
    <section className="history-panel">
      <div className="history-header">
        <div>
          <p className="eyebrow">History</p>
          <h2>Recent predictions</h2>
        </div>
        <button className="button-secondary" onClick={onClear} disabled={history.length === 0}>
          Clear history
        </button>
      </div>

      {history.length === 0 ? (
        <div className="history-empty">
          <p>No predictions yet. Upload an image to start classifying waste.</p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((entry, index) => (
            <article key={`${entry.createdAt}-${index}`} className="history-item">
              <div>
                <strong>{entry.name}</strong>
                <p>{new Date(entry.createdAt).toLocaleString()}</p>
              </div>
              <div>
                <span className="history-chip">{entry.category}</span>
                <span>{entry.confidence}%</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default HistoryPanel
