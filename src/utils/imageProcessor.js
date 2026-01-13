import { CANVAS_SIZE, WATERMARK_TEXT } from '../constants'

export const processImage = (imgSrc, canvas) => {
  return new Promise((resolve) => {
    const ctx = canvas.getContext('2d')
    const img = new Image()

    img.onload = () => {
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

      const scale = Math.max(CANVAS_SIZE / img.width, CANVAS_SIZE / img.height)
      const x = (CANVAS_SIZE - img.width * scale) / 2
      const y = (CANVAS_SIZE - img.height * scale) / 2
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale)

      ctx.font = 'bold 14px monospace'
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
      ctx.textAlign = 'right'
      ctx.textBaseline = 'top'
      ctx.fillText(WATERMARK_TEXT, CANVAS_SIZE - 10, 10)

      resolve(canvas.toDataURL('image/png'))
    }
    img.src = imgSrc
  })
}

export const downloadImage = (dataUrl, filename = 'meowify-meme.png') => {
  const link = document.createElement('a')
  link.download = filename
  link.href = dataUrl
  link.click()
}
