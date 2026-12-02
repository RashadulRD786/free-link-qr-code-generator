import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import {
  copyPngToClipboard,
  filenameFor,
  renderBlob,
  saveBlob,
  type ExportFormat,
} from '../lib/exportQr'
import type { QrStyle } from '../lib/qrOptions'

interface Props {
  url: string | null
  style: QrStyle
  notify: (text: string, kind?: 'ok' | 'error') => void
}

type Phase = 'idle' | 'busy' | 'done'
const SIZES = [512, 1024, 2048]
const CONFETTI = ['#6366f1', '#8b5cf6', '#ec4899', '#38bdf8', '#f59e0b', '#10b981']

export function DownloadBar({ url, style, notify }: Props) {
  const [size, setSize] = useState(1024)
  const [phase, setPhase] = useState<Phase>('idle')
  const [burst, setBurst] = useState(0)
  const reduce = useReducedMotion()
  const disabled = !url || phase === 'busy'

  async function download(format: ExportFormat) {
    if (!url) return
    setPhase('busy')
    try {
      const blob = await renderBlob(url, style, format, size)
      saveBlob(blob, filenameFor(url, format))
      setPhase('done')
      setBurst((b) => b + 1)
      notify(`${format.toUpperCase()} downloaded`)
      setTimeout(() => setPhase('idle'), 1800)
    } catch {
      setPhase('idle')
      notify('Could not create the file – please try again', 'error')
    }
  }

  async function copy() {
    if (!url) return
    try {
      await copyPngToClipboard(await renderBlob(url, style, 'png', size))
      notify('QR code copied to clipboard')
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Copy failed', 'error')
    }
  }

  return (
    <div className="glass p-4 sm:p-5">
      <div className="relative">
        <motion.button
          type="button"
          className="btn btn-primary relative w-full overflow-visible !py-4 text-base"
          disabled={disabled}
          onClick={() => download('png')}
          whileHover={disabled ? undefined : { scale: 1.015 }}
          whileTap={disabled ? undefined : { scale: 0.97 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {phase === 'busy' ? (
              <motion.span key="b" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} className="flex items-center gap-2">
                <svg className="animate-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M21 12a9 9 0 1 1-6.2-8.55" /></svg>
                Creating…
              </motion.span>
            ) : phase === 'done' ? (
              <motion.span key="d" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }} className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><motion.path d="M5 13l4 4L19 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35 }} /></svg>
                Saved!
              </motion.span>
            ) : (
              <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" /></svg>
                Download PNG
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {!reduce && burst > 0 && (
          <div key={burst} className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden>
            {Array.from({ length: 16 }, (_, i) => {
              const angle = (i / 16) * Math.PI * 2
              const dist = 70 + (i % 3) * 22
              return (
                <motion.i
                  key={i}
                  className="absolute block h-2 w-2 rounded-sm"
                  style={{ background: CONFETTI[i % CONFETTI.length] }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
                  animate={{ x: Math.cos(angle) * dist * 1.6, y: Math.sin(angle) * dist * 0.9 - 14, opacity: 0, scale: 0.4, rotate: 240 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                />
              )
            })}
          </div>
        )}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <button type="button" className="btn btn-ghost" disabled={disabled} onClick={() => download('svg')}>
          Download SVG
        </button>
        <button type="button" className="btn btn-ghost" disabled={disabled} onClick={copy}>
          Copy image
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="label">PNG size</span>
        <div className="flex gap-1.5 rounded-xl bg-[var(--field)] p-1" role="radiogroup" aria-label="PNG size">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={size === s}
              onClick={() => setSize(s)}
              className="relative rounded-lg px-3 py-1.5 text-xs font-bold"
            >
              {size === s && (
                <motion.span layoutId="size-pill" className="absolute inset-0 rounded-lg bg-[var(--surface-solid)] shadow" transition={{ type: 'spring', stiffness: 450, damping: 32 }} />
              )}
              <span className={`relative ${size === s ? 'text-[var(--a1)]' : 'text-[var(--muted)]'}`}>{s}px</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
