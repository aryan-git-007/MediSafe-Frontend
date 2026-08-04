import React, { createContext, useState, useEffect, useCallback } from 'react'
import { authService } from '../services/authService'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [token, setToken]     = useState(null)
  const [loading, setLoading] = useState(true)

  const clearSession = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('medisafe_token')
    localStorage.removeItem('medisafe_user')
  }, [])

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('medisafe_token')
      const storedUser  = localStorage.getItem('medisafe_user')
      if (storedToken && storedUser) {
        setToken(storedToken)
        setUser(JSON.parse(storedUser))
      }
    } catch {
      clearSession()
    } finally {
      setLoading(false)
    }
  }, [clearSession])

  // Listen for 401 auto-logout fired by api.js interceptor
  useEffect(() => {
    const handler = () => clearSession()
    window.addEventListener('medisafe:logout', handler)
    return () => window.removeEventListener('medisafe:logout', handler)
  }, [clearSession])

  const login = useCallback(async (email, password) => {
    const data = await authService.login(email, password)
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('medisafe_token', data.token)
    localStorage.setItem('medisafe_user', JSON.stringify(data.user))
    return data
  }, [])

  const signup = useCallback(async (name, email, password) => {
    const data = await authService.signup(name, email, password)
    setToken(data.token)
    setUser(data.user)
    localStorage.setItem('medisafe_token', data.token)
    localStorage.setItem('medisafe_user', JSON.stringify(data.user))
    return data
  }, [])

  const logout = clearSession

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
