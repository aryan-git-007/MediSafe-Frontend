import React, { useRef, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Upload, Camera, FileImage, X, Sparkles, Info, 
  AlertCircle, Check, Shield, Zap, FileCheck,
  ArrowRight, Loader2
} from 'lucide-react'
import { useUpload } from '../hooks/useUpload'
import { usePageTitle } from '../hooks/usePageTitle'
import { useReducedMotion } from '../hooks/useReducedMotion'
import Loader from '../components/Loader'
import { cn } from '../utils/cn'

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
    <div className="p-2 rounded-lg bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 flex-shrink-0">
      <Icon className="w-4 h-4" />
    </div>
    <div>
      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{title}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{description}</p>
    </div>
  </div>
)

export default function UploadPrescription() {
  const { file, preview, loading, error, selectFile, clearFile, submit } = useUpload()
  const cameraRef = useRef(null)
  const reduced = useReducedMotion()
  const [isDragging, setIsDragging] = useState(false)
  usePageTitle('Upload Prescription')

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'image/heic': ['.heic'],
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    onDrop: ([accepted]) => accepted && selectFile(accepted),
    noClick: !!file,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
  })

  const features = [
    { icon: Shield, title: 'Secure Processing', description: 'Your data is encrypted and private' },
    { icon: Zap, title: 'Quick Results', description: 'Get interaction checks in seconds' },
    { icon: FileCheck, title: 'Smart OCR', description: 'AI-powered text extraction' },
  ]

  return (
    <>
      {loading && <Loader message="Reading your prescription…" />}

      <motion.div
        className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
              Upload Prescription
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Take a photo or upload a scan. Our AI will extract medicine names for safety checking.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {features.map((feature, i) => (
              <FeatureCard key={i} {...feature} />
            ))}
          </div>

          {/* Drop Zone */}
          <motion.div
            {...getRootProps()}
            className={cn(
              'relative rounded-3xl border-2 border-dashed transition-all overflow-hidden',
              isDragActive
                ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 shadow-lg shadow-brand-500/10'
                : 'border-slate-300 dark:border-slate-600 hover:border-brand-400 bg-white dark:bg-slate-800 hover:bg-brand-50/50 dark:hover:bg-brand-900/5',
              file ? 'cursor-default' : 'cursor-pointer'
            )}
            whileHover={!file ? { scale: 1.005 } : {}}
            transition={{ duration: 0.2 }}
          >
            <input {...getInputProps()} aria-label="Upload prescription file" />

            <AnimatePresence mode="wait">
              {preview ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative"
                >
                  <img
                    src={preview}
                    alt="Prescription preview"
                    className="w-full max-h-96 object-contain rounded-3xl p-4"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent rounded-3xl pointer-events-none" />
                </motion.div>
              ) : (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col items-center justify-center py-16 px-6 text-center"
                >
                  <div className="w-20 h-20 bg-brand-100 dark:bg-brand-900/30 rounded-3xl flex items-center justify-center mb-6">
                    <FileImage className="w-10 h-10 text-brand-600 dark:text-brand-400" />
                  </div>
                  <p className="text-xl font-semibold text-slate-700 dark:text-slate-200">
                    {isDragActive ? 'Drop your file here' : 'Drag & drop your prescription'}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                    or use the buttons below
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-4">
                    JPG, PNG, WEBP, HEIC or PDF · up to 15 MB
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Selected File */}
          <AnimatePresence>
            {file && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 flex items-center justify-between bg-white dark:bg-slate-800 rounded-xl px-4 py-3 border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400">
                    <FileImage className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">
                      {(file.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                </div>
                <button
                  onClick={clearFile}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                role="alert"
                className="mt-3 flex items-start gap-2 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 text-sm"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <label className="flex-1 btn-secondary cursor-pointer justify-center py-3.5">
              <Upload className="w-4 h-4" />
              Browse Files
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.heic,.pdf"
                onChange={(e) => selectFile(e.target.files[0])}
                className="sr-only"
                aria-label="Browse for prescription file"
              />
            </label>

            <button
              type="button"
              onClick={() => cameraRef.current?.click()}
              className="flex-1 btn-secondary justify-center py-3.5"
            >
              <Camera className="w-4 h-4" />
              Take Photo
            </button>
            <input
              ref={cameraRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => selectFile(e.target.files[0])}
              className="sr-only"
              aria-label="Take photo of prescription"
            />

            <button
              type="button"
              onClick={submit}
              disabled={!file || loading}
              className="flex-1 btn-primary justify-center py-3.5 text-base"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Process Prescription
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8 bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 rounded-2xl p-5 flex items-start gap-3"
          >
            <Info className="w-5 h-5 text-brand-600 dark:text-brand-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-brand-700 dark:text-brand-300">
                How it works
              </p>
              <p className="text-sm text-brand-600 dark:text-brand-400 leading-relaxed">
                After uploading, our AI extracts medicine names from your prescription. 
                You'll review and correct them before the interaction check.
              </p>
            </div>
          </motion.div>

          {/* Trust Badge */}
          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-slate-400 dark:text-slate-500">
            <span className="flex items-center gap-1">
              <Check className="w-3 h-3 text-emerald-500" />
              Encrypted
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3 h-3 text-emerald-500" />
              Private
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-3 h-3 text-emerald-500" />
              Secure
            </span>
          </div>
        </div>
      </motion.div>
    </>
  )
}