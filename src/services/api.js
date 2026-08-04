import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  timeout: 30000,
})

// ── Request: attach JWT ───────────────────────────────────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('medisafe_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// ── Response: normalise errors + auto-logout on 401 ──────────────────────────
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // Clear session and redirect to login without importing React Router
      // (avoids circular dependency — let the auth context react to storage change)
      localStorage.removeItem('medisafe_token')
      localStorage.removeItem('medisafe_user')
      // Dispatch a custom event so AuthContext can react synchronously
      window.dispatchEvent(new Event('medisafe:logout'))
    }

    const message =
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.message ||
      'An unexpected error occurred.'

    return Promise.reject(new Error(message))
  }
)

export default api
