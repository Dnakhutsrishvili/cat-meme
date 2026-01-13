import { CAT_API_BASE, CANVAS_SIZE } from '../constants'

export const fetchCatMeme = async (text) => {
  const url = `${CAT_API_BASE}/${encodeURIComponent(text)}?fontSize=40&fontColor=white&width=${CANVAS_SIZE}&height=${CANVAS_SIZE}&timestamp=${Date.now()}`
  const response = await fetch(url)
  const blob = await response.blob()

  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.readAsDataURL(blob)
  })
}
