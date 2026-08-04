import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ErrorBoundary } from 'react-error-boundary'
import { useAuth } from './hooks/useAuth'
import { useUIStore } from './store/uiStore'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Signup from './pages/Signup'
import UploadPrescription from './pages/UploadPrescription'
import ReviewText from './pages/ReviewText'
import Results from './pages/Results'
import DrugDetail from './pages/DrugDetail'
import History from './pages/History'
import NotFound from './pages/NotFound'
import ErrorFallback from './components/ErrorFallback'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  const initTheme = useUIStore((s) => s.initTheme)

  useEffect(() => {
    initTheme()
  }, [initTheme])

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
      <Navbar />
      <main className="flex-1">
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          <Routes>
            <Route path="/login"     element={<Login />} />
            <Route path="/signup"    element={<Signup />} />
            <Route path="/"          element={<ProtectedRoute><UploadPrescription /></ProtectedRoute>} />
            <Route path="/upload"    element={<ProtectedRoute><UploadPrescription /></ProtectedRoute>} />
            <Route path="/review"    element={<ProtectedRoute><ReviewText /></ProtectedRoute>} />
            <Route path="/results"   element={<ProtectedRoute><Results /></ProtectedRoute>} />
            <Route path="/drugs/:id" element={<ProtectedRoute><DrugDetail /></ProtectedRoute>} />
            <Route path="/history"   element={<ProtectedRoute><History /></ProtectedRoute>} />
            <Route path="*"          element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </main>
    </div>
  )
}
