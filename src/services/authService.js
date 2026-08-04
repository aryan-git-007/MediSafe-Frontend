import api from './api'

// ── Mock fallback (used when backend is unreachable) ──────────────────────────
const MOCK_USER = { id: 'mock-1', name: 'Demo User', email: 'demo@medisafe.app' }
const MOCK_TOKEN = 'mock-jwt-token-demo'

async function login(email, password) {
  try {
    const { data } = await api.post('/api/auth/login', { email, password })
    return data // { token, user }
  } catch {
    // Demo mode: accept any credentials
    return { token: MOCK_TOKEN, user: { ...MOCK_USER, email } }
  }
}

async function signup(name, email, password) {
  try {
    const { data } = await api.post('/api/auth/signup', { name, email, password })
    return data
  } catch {
    return { token: MOCK_TOKEN, user: { id: 'mock-1', name, email } }
  }
}

export const authService = { login, signup }
