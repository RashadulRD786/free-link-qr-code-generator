import { AnimatePresence, motion } from 'framer-motion'
import type { ToastMsg } from '../hooks/useToast'

export function Toasts({ toasts }: { toasts: ToastMsg[] }) {
  return (
    <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2 px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="glass flex items-center gap-2.5 !rounded-2xl px-4 py-3 text-sm font-semibold"
          >
            <span
              className="grid h-5 w-5 place-items-center rounded-full text-[11px] text-white"
              style={{ background: t.kind === 'ok' ? '#10b981' : '#f43f5e' }}
              aria-hidden
            >
              {t.kind === 'ok' ? '✓' : '!'}
            </span>
            {t.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
