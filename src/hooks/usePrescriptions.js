import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { prescriptionService } from '../services/prescriptionService'

/**
 * Mutation: upload a prescription file → returns { lines }.
 * Components call this instead of calling prescriptionService directly.
 */
export function useUploadPrescription({ onSuccess } = {}) {
  return useMutation({
    mutationFn: (file) => prescriptionService.uploadPrescription(file),
    onSuccess: (data) => {
      toast.success('Prescription scanned successfully')
      onSuccess?.(data)
    },
    onError: (err) => {
      toast.error(err.message || 'OCR processing failed. Please try again.')
    },
  })
}

/**
 * Mutation: submit drug names → returns interaction results.
 */
export function useCheckInteractions({ onSuccess } = {}) {
  return useMutation({
    mutationFn: (drugNames) => prescriptionService.checkInteractions(drugNames),
    onSuccess: (data) => {
      toast.success('Interaction check complete')
      onSuccess?.(data)
    },
    onError: (err) => {
      toast.error(err.message || 'Interaction check failed. Please try again.')
    },
  })
}
