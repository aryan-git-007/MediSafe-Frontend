import api from './api'

// ── Mock OCR result ───────────────────────────────────────────────────────────
const MOCK_OCR_LINES = [
  'Metformin 500mg',
  'Lisinopril 10mg',
  'Atorvastatin 20mg',
  'Aspirin 81mg',
]

// ── Mock interaction results ──────────────────────────────────────────────────
const MOCK_RESULTS = {
  drugs: [
    { id: 'd1', name: 'Metformin',     brandName: 'Glucophage',  severity: 'safe',      interactions: [] },
    { id: 'd2', name: 'Lisinopril',    brandName: 'Prinivil',    severity: 'caution',   interactions: [
      { withDrug: 'Aspirin', description: 'NSAIDs like Aspirin may reduce the blood-pressure-lowering effect of Lisinopril and can increase the risk of kidney problems when taken together regularly.' }
    ]},
    { id: 'd3', name: 'Atorvastatin',  brandName: 'Lipitor',     severity: 'safe',      interactions: [] },
    { id: 'd4', name: 'Aspirin',       brandName: 'Bayer Aspirin', severity: 'caution', interactions: [
      { withDrug: 'Lisinopril', description: 'NSAIDs like Aspirin may reduce the blood-pressure-lowering effect of Lisinopril and can increase the risk of kidney problems when taken together regularly.' }
    ]},
  ],
  overallSeverity: 'caution',
  summary: 'Two of your medications may interact. Please review the highlighted items and consult your pharmacist or doctor before continuing this regimen.',
  checkedAt: new Date().toISOString(),
}

async function uploadPrescription(file) {
  try {
    const form = new FormData()
    form.append('file', file)
    const { data } = await api.post('/api/prescriptions/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data // { lines: string[] }
  } catch {
    // Simulate OCR delay
    await new Promise((r) => setTimeout(r, 1500))
    return { lines: MOCK_OCR_LINES }
  }
}

async function checkInteractions(drugNames) {
  try {
    const { data } = await api.post('/api/prescriptions/check', { drugs: drugNames })
    return data
  } catch {
    await new Promise((r) => setTimeout(r, 1200))
    return MOCK_RESULTS
  }
}

export const prescriptionService = { uploadPrescription, checkInteractions }
