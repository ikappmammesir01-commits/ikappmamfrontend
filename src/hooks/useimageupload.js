import { useState } from 'react'

export function useImageUpload() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const uploadFromFile = (file) => {
    return new Promise((resolve, reject) => {
      setLoading(true)
      setError(null)

      const reader = new FileReader()
      reader.onload = (e) => {
        setLoading(false)
        resolve(e.target.result) // Base64
      }
      reader.onerror = (err) => {
        setLoading(false)
        setError('Error reading file')
        reject(err)
      }
      reader.readAsDataURL(file)
    })
  }

  const validateImageUrl = (url) => {
    return new Promise((resolve, reject) => {
      setLoading(true)
      setError(null)

      const img = new Image()
      img.onload = () => {
        setLoading(false)
        resolve(url)
      }
      img.onerror = () => {
        setLoading(false)
        setError('Invalid image URL')
        reject(new Error('Invalid URL'))
      }
      img.src = url
    })
  }

  return { uploadFromFile, validateImageUrl, loading, error }
}