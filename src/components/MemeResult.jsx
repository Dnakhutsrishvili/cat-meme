import './MemeResult.css'

export const MemeResult = ({ image, onDownload }) => {
  if (!image) return null

  return (
    <div className="result">
      <div className="result__image-wrapper">
        <img src={image} alt="cat meme" className="result__image" />
      </div>
      <button className="result__download" onClick={onDownload}>
        download
      </button>
    </div>
  )
}
