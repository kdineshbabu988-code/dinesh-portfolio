import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <p className="font-num text-6xl font-extrabold text-primary">404</p>
      <h1 className="mt-3 font-heading text-section-sm font-semibold text-primary">
        Page not found
      </h1>
      <p className="mt-3 max-w-sm text-body text-secondary">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-8 flex items-center gap-2 rounded-card bg-primary px-6 py-3 text-btn font-semibold text-white transition-colors hover:bg-accent"
      >
        <ArrowLeft size={16} />
        Back to home
      </Link>
    </motion.div>
  )
}
