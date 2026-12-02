import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import QRCodeStyling from 'qr-code-styling'
import { useEffect, useRef, useState } from 'react'
import { SAMPLE_URL } from '../config'
import { buildOptions, type QrStyle, type Warning } from '../lib/qrOptions'

interface Props {
  url: string | null // null = nothing valid yet (shows a dimmed sample)
  style: QrStyle
  warnings: Warning[]
}

const PREVIEW_SIZE = 320

export function QrPreview({ url, style, warnings }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const qrRef = useRef<QRCodeStyling | null>(null)
  const controls = useAnimationControls()
  const [scanKey, setScanKey] = useState(0)
  const active = url !== null
  const data = url ?? SAMPLE_URL

  // Create the QR instance once and mount it.
  useEffect(() => {
    const qr = new QRCodeStyling(buildOptions(data, style, { size: PREVIEW_SIZE, type: 'svg' }))
    qrRef.current = qr
    if (hostRef.current) {
      hostRef.current.innerHTML = ''
      qr.append(hostRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Re-render in place whenever data or style changes.
  useEffect(() => {
    qrRef.current?.update(buildOptions(data, style, { size: PREVIEW_SIZE, type: 'svg' }))
  }, [data, style])

  // Reveal animation each time a new valid URL appears.
  useEffect(() => {
    if (!url) return
    setScanKey((k) => k + 1)
    controls.start({
      clipPath: ['circle(0% at 50% 50%)', 'circle(75% at 50% 50%)'],
      scale: [0.94, 1],
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    })
  }, [url, controls])

  return (
    <div className="glass p-5 sm:p-7">
      <h2 className="sr-only">QR code preview</h2>
      <p className="sr-only" role="status" aria-live="polite">
        {active ? `QR code ready. It opens ${url}` : ''}
      </p>
      <div className="mb-4 flex items-center justify-between">
        <span className="label">Live preview</span>
        <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)]">
          <span className={`h-2 w-2 rounded-full ${active ? 'bg-emerald-500' : 'bg-amber-400'}`} />
          {active ? 'Ready to download' : 'Waiting for a link'}
        </span>
      </div>

      <div className="relative mx-auto w-full max-w-[340px]">
        <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />

        <motion.div
          className={`relative overflow-hidden rounded-2xl ${style.transparentBg ? 'checker' : ''}`}
        >
          <motion.div animate={controls}>
            <div
              ref={hostRef}
              className="qr-host transition-[filter,opacity] duration-500"
              style={{ filter: active ? 'none' : 'blur(3px) grayscale(0.4)', opacity: active ? 1 : 0.4 }}
              aria-label={active ? `QR code for ${url}` : 'Sample QR code'}
              role="img"
            />
          </motion.div>

          <AnimatePresence>
            {active && (
              <motion.div
                key={scanKey}
                className="scan-line"
                initial={{ top: '0%', opacity: 0 }}
                animate={{ top: '100%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                aria-hidden
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {!active && (
              <motion.div
                className="absolute inset-0 grid place-items-center p-6 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="glass !rounded-2xl px-5 py-3 text-sm font-bold">
                  👆 Paste a link to generate
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className={`space-y-2 ${warnings.length ? 'mt-5' : 'mt-1'}`} aria-live="polite">
        <AnimatePresence initial={false}>
          {warnings.map((w) => (
            <motion.p
              key={w.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden rounded-xl bg-amber-500/10 px-3 py-2 text-xs font-medium leading-relaxed text-amber-700 dark:text-amber-300"
            >
              ⚠️ {w.text}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
