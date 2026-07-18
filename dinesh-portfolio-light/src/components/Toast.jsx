import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, XCircle } from 'lucide-react'

export default function Toast({ status }) {
  const isSuccess = status === 'success'
  const isError = status === 'error'
  const show = isSuccess || isError

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-7 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-card border border-border bg-primary px-5 py-3.5 text-white shadow-soft-lg"
          role="status"
        >
          {isSuccess ? (
            <CheckCircle2 size={18} className="text-success" />
          ) : (
            <XCircle size={18} className="text-red-400" />
          )}
          <span className="text-sm font-medium">
            {isSuccess ? 'Message sent — thanks for reaching out!' : 'Something went wrong. Please try again.'}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
