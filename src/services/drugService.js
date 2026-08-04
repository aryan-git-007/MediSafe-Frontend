import api from './api'

const MOCK_DRUGS = {
  d1: {
    id: 'd1',
    name: 'Metformin',
    brandName: 'Glucophage',
    drugClass: 'Biguanide',
    usage: 'Used to treat type 2 diabetes by lowering blood sugar levels.',
    commonDose: '500–2000 mg daily',
    sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset', 'Lactic acidosis (rare)'],
    notes: 'Take with meals to reduce stomach upset. Avoid alcohol. Kidney function should be monitored regularly.',
    severity: 'safe',
  },
  d2: {
    id: 'd2',
    name: 'Lisinopril',
    brandName: 'Prinivil / Zestril',
    drugClass: 'ACE Inhibitor',
    usage: 'Used to treat high blood pressure and heart failure, and to protect the kidneys in diabetic patients.',
    commonDose: '10–40 mg once daily',
    sideEffects: ['Dry cough', 'Dizziness', 'Elevated potassium', 'Rare: angioedema'],
    notes: 'Monitor potassium levels. Avoid NSAIDs when possible. Seek emergency care if swelling of face or throat occurs.',
    severity: 'caution',
  },
  d3: {
    id: 'd3',
    name: 'Atorvastatin',
    brandName: 'Lipitor',
    drugClass: 'Statin',
    usage: 'Lowers cholesterol and triglycerides to reduce the risk of heart attack and stroke.',
    commonDose: '10–80 mg once daily',
    sideEffects: ['Muscle pain', 'Liver enzyme elevation', 'Headache'],
    notes: 'Report unexplained muscle pain immediately. Avoid grapefruit juice, which can increase drug levels.',
    severity: 'safe',
  },
  d4: {
    id: 'd4',
    name: 'Aspirin',
    brandName: 'Bayer Aspirin',
    drugClass: 'NSAID / Antiplatelet',
    usage: 'Low-dose aspirin reduces the risk of blood clots, heart attack, and stroke.',
    commonDose: '81–325 mg daily',
    sideEffects: ['Stomach irritation', 'Bleeding risk', 'Tinnitus at high doses'],
    notes: 'Take with food or milk. Avoid if you have a bleeding disorder. Inform your doctor before any surgical procedure.',
    severity: 'caution',
  },
}

async function getDrug(id) {
  try {
    const { data } = await api.get(`/api/drugs/${id}`)
    return data
  } catch {
    await new Promise((r) => setTimeout(r, 400))
    return MOCK_DRUGS[id] || { id, name: 'Unknown Drug', brandName: '', usage: 'No information available.', sideEffects: [], notes: '', severity: 'safe' }
  }
}

async function getHistory() {
  try {
    const { data } = await api.get('/api/history')
    return data
  } catch {
    await new Promise((r) => setTimeout(r, 600))
    return MOCK_HISTORY
  }
}

const MOCK_HISTORY = [
  { id: 'h1', date: '2026-07-28T10:00:00Z', drugCount: 4, overallSeverity: 'caution',   drugs: ['Metformin', 'Lisinopril', 'Atorvastatin', 'Aspirin'] },
  { id: 'h2', date: '2026-07-14T09:30:00Z', drugCount: 3, overallSeverity: 'safe',      drugs: ['Metformin', 'Atorvastatin', 'Vitamin D3'] },
  { id: 'h3', date: '2026-06-30T14:15:00Z', drugCount: 5, overallSeverity: 'dangerous', drugs: ['Warfarin', 'Ibuprofen', 'Aspirin', 'Metformin', 'Lisinopril'] },
  { id: 'h4', date: '2026-06-15T11:00:00Z', drugCount: 2, overallSeverity: 'safe',      drugs: ['Atorvastatin', 'Vitamin D3'] },
  { id: 'h5', date: '2026-05-30T08:45:00Z', drugCount: 3, overallSeverity: 'caution',   drugs: ['Lisinopril', 'Aspirin', 'Metformin'] },
]

export const drugService = { getDrug, getHistory }
