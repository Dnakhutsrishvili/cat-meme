import { useRef } from 'react'
import './ActionButtons.css'

export const ActionButtons = ({ onGenerate, onUpload, loading }) => {
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) onUpload(file)
  }

  return (
    <div className="actions">
      <button
        className="actions__btn actions__btn--primary"
        onClick={onGenerate}
        disabled={loading}
      >
        {loading ? (
          <span className="actions__loading">generating</span>
        ) : (
          'generate'
        )}
      </button>
      <button
        className="actions__btn actions__btn--secondary"
        onClick={() => fileInputRef.current.click()}
      >
        upload
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        hidden
      />
    </div>
  )
}
