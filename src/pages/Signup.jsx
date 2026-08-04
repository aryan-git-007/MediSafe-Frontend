import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { 
  ShieldPlus, AlertCircle, ShieldCheck, Pill, Activity,
  User, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { signupSchema } from '../utils/validators'
import Input from '../components/ui/Input'
import { cn } from '../utils/cn'

export default function Signup() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const reduced = useReducedMotion()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  usePageTitle('Create Account')

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(signupSchema) })

  async function onSubmit(values) {
    try {
      await signup(values.name.trim(), values.email, values.password)
      toast.success('Account created — welcome to MediSafe!')
      navigate('/')
    } catch (err) {
      setError('root', { message: err.message || 'Sign up failed. Please try again.' })
    }
  }

  const features = [
    { icon: ShieldCheck, text: 'Instant interaction detection' },
    { icon: Pill, text: 'Plain-language explanations' },
    { icon: Activity, text: 'Track your prescription history' },
  ]

  return (
    <div className="min-h-[calc(100vh-4rem)] flex bg-slate-50 dark:bg-slate-900">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-600 via-brand-600 to-teal-600 flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full" />
        <div className="absolute -bottom-40 -left-20 w-80 h-80 bg-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <ShieldPlus className="w-6 h-6 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-bold text-white">MediSafe</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-white leading-tight mb-4">
              Safe starts with<br />knowing your meds.
            </h2>
            <p className="text-brand-100 text-lg leading-relaxed max-w-sm">
              Create your free account and start checking prescription interactions in seconds.
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 space-y-4">
          {features.map(({ icon: Icon, text }, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-white/90 text-sm font-medium">{text}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-teal-500 rounded-2xl flex items-center justify-center">
              <ShieldPlus className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">
              Medi<span className="text-brand-600">Safe</span>
            </span>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 p-8 sm:p-10 border border-slate-200 dark:border-slate-700">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                Create your account
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                Start checking your prescriptions safely
              </p>
            </div>

            {errors.root && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                role="alert"
                className="mb-6 flex items-start gap-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 text-sm"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {errors.root.message}
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Full name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Jane Smith"
                    className={cn(
                      "w-full pl-10 pr-4 py-3 rounded-xl border transition-all bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder:text-slate-400",
                      errors.name 
                        ? "border-red-300 dark:border-red-700 focus:ring-red-500" 
                        : "border-slate-200 dark:border-slate-700 focus:ring-brand-500 focus:border-transparent",
                      "focus:outline-none focus:ring-2"
                    )}
                    {...register('name')}
                  />
                </div>
                {errors.name && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className={cn(
                      "w-full pl-10 pr-4 py-3 rounded-xl border transition-all bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder:text-slate-400",
                      errors.email 
                        ? "border-red-300 dark:border-red-700 focus:ring-red-500" 
                        : "border-slate-200 dark:border-slate-700 focus:ring-brand-500 focus:border-transparent",
                      "focus:outline-none focus:ring-2"
                    )}
                    {...register('email')}
                  />
                </div>
                {errors.email && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Minimum 8 characters"
                    className={cn(
                      "w-full pl-10 pr-12 py-3 rounded-xl border transition-all bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder:text-slate-400",
                      errors.password 
                        ? "border-red-300 dark:border-red-700 focus:ring-red-500" 
                        : "border-slate-200 dark:border-slate-700 focus:ring-brand-500 focus:border-transparent",
                      "focus:outline-none focus:ring-2"
                    )}
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.password.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Confirm password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Repeat your password"
                    className={cn(
                      "w-full pl-10 pr-12 py-3 rounded-xl border transition-all bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder:text-slate-400",
                      errors.confirm 
                        ? "border-red-300 dark:border-red-700 focus:ring-red-500" 
                        : "border-slate-200 dark:border-slate-700 focus:ring-brand-500 focus:border-transparent",
                      "focus:outline-none focus:ring-2"
                    )}
                    {...register('confirm')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.confirm && (
                  <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.confirm.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-xl font-medium hover:from-brand-700 hover:to-brand-800 transition-all shadow-lg shadow-brand-500/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating account…
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 font-medium transition-colors"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>

          <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-6 px-4 leading-relaxed">
            MediSafe is a safety-awareness tool. It does not replace advice from a qualified
            healthcare professional.
          </p>
        </motion.div>
      </div>
    </div>
  )
}