import { useState, useRef } from 'react'
import { processImage, downloadImage } from '../utils/imageProcessor'
import { fetchCatMeme } from '../utils/api'
import { CANVAS_SIZE } from '../constants'

export const useMemeGenerator = () => {
  const [finalImage, setFinalImage] = useState(null)
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const canvasRef = useRef(null)

  const handleGenerate = async () => {
    if (!text.trim()) {
      alert('type something first!')
      return
    }

    setLoading(true)
    try {
      const imgData = await fetchCatMeme(text)
      const result = await processImage(imgData, canvasRef.current)
      setFinalImage(result)
    } catch {
      alert('failed to generate. try again!')
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (file) => {
    const reader = new FileReader()
    reader.onload = async (e) => {
      const result = await processImage(e.target.result, canvasRef.current)
      setFinalImage(result)
    }
    reader.readAsDataURL(file)
  }

  const handleDownload = () => {
    if (finalImage) downloadImage(finalImage)
  }

  return {
    finalImage,
    text,
    setText,
    loading,
    canvasRef,
    canvasSize: CANVAS_SIZE,
    handleGenerate,
    handleUpload,
    handleDownload,
  }
}
