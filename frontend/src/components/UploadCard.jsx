import { useState, useEffect } from 'react'
import './UploadCard.css'

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/bmp']

function UploadCard({ onPrediction }) {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [message, setMessage] = useState('Upload a waste image to get a prediction.')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!file) {
      setPreview('')
      return
    }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const handleFileChange = (event) => {
    const nextFile = event.target.files[0]
    if (!nextFile) {
      setFile(null)
      setMessage('Upload a waste image to get a prediction.')
      return
    }
    if (!ALLOWED_TYPES.includes(nextFile.type)) {
      setMessage('Please choose a PNG, JPG, JPEG or BMP image.')
      setFile(null)
      return
    }

    setMessage('Ready to classify your image.')
    setFile(nextFile)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!file) {
      setMessage('Select an image before submitting.')
      return
    }

    const formData = new FormData()
    formData.append('image', file)
    setLoading(true)
    setMessage('Classifying image...')

    try {
      const response = await fetch('/predict', {
        method: 'POST',
        body: formData
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Prediction failed. Please try another image.')
      }

      const prediction = {
        createdAt: new Date().toISOString(),
        name: file.name,
        category: result.class,
        confidence: result.confidence,
        scores: result.scores
      }
      onPrediction(prediction)
      setMessage('Prediction complete. Scroll down to see your latest results.')
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="upload-card">
      <div className="upload-card-header">
        <div>
          <p className="eyebrow">Prediction</p>
          <h2>Upload and classify</h2>
        </div>
        <span className="badge">Live model</span>
      </div>

      <div className="upload-preview">
        {preview ? (
          <img src={preview} alt="Preview" />
        ) : (
          <div className="preview-placeholder">Preview will appear here</div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="upload-form">
        <label className="file-input-label">
          <span>{file ? file.name : 'Choose an image file'}</span>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </label>
        <button className="button-primary" type="submit" disabled={loading}>
          {loading ? 'Analyzing...' : 'Get prediction'}
        </button>
      </form>

      <div className="upload-message">{message}</div>
    </section>
  )
}

export default UploadCard
