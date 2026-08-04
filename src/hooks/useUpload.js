import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { prescriptionService } from '../services/prescriptionService'

const ACCEPTED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf']
const MAX_BYTES = 15 * 1024 * 1024 // 15 MB

/**
 * Encapsulates all upload-screen state and logic.
 * Returns everything UploadPrescription.jsx needs.
 */
export function useUpload() {
  const navigate = useNavigate()

  const [file, setFile]       = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const selectFile = useCallback((f) => {
    setError('')
    if (!f) return

    if (!ACCEPTED_MIME.includes(f.type)) {
      setError('Please upload a JPG, PNG, WEBP, HEIC, or PDF file.')
      return
    }
    if (f.size > MAX_BYTES) {
      setError('File size must be under 15 MB.')
      return
    }

    setFile(f)

    if (f.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (ev) => setPreview(ev.target.result)
      reader.readAsDataURL(f)
    } else {
      setPreview(null)
    }
  }, [])

  const clearFile = useCallback(() => {
    setFile(null)
    setPreview(null)
    setError('')
  }, [])

  const submit = useCallback(async () => {
    if (!file) {
      setError('Please select a file first.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const result = await prescriptionService.uploadPrescription(file)
      toast.success('Prescription scanned successfully')
      navigate('/review', { state: { lines: result.lines, preview } })
    } catch (err) {
      const msg = err.message || 'OCR processing failed. Please try again.'
      setError(msg)
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }, [file, preview, navigate])

  return { file, preview, loading, error, selectFile, clearFile, submit }
}
