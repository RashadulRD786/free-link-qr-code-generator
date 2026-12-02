import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { reasonMessage, type UrlResult } from '../lib/validateUrl'

interface Props {
  value: string
  onChange: (v: string) => void
  result: UrlResult
  onError: (msg: string) => void
}

export function UrlInput({ value, onChange, result, onError }: Props) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => ref.current?.focus(), [])

  const invalid = !!value.trim() && !result.ok
  const message = !result.ok ? reasonMessage[result.reason] : ''

  async function paste() {
    try {
      const text = await navigator.clipboard.readText()
      if (text) onChange(text.trim())
      ref.current?.focus()
    } catch {
      onError('Clipboard access was blocked – press Ctrl/Cmd + V instead')
    }
  }

  return (
    <div>
      <motion.div
        className="url-wrap"
        data-invalid={invalid}
        animate={invalid ? { x: [0, -7, 7, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        key={invalid ? 'bad' : 'ok'}
      >
        <div className="flex items-center gap-2 rounded-[18px] bg-[var(--surface-solid)] p-2 pl-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[var(--accent-text)]" aria-hidden>
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <input
            id="url-input"
            ref={ref}
            type="text"
            inputMode="url"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste your link, e.g. example.com/my-page"
            aria-label="Link to turn into a QR code"
            aria-invalid={invalid}
            aria-describedby="url-msg"
            className="min-w-0 flex-1 bg-transparent py-3 text-base font-medium outline-none placeholder:text-[var(--muted)] sm:text-lg"
          />
          <AnimatePresence mode="popLayout" initial={false}>
            {value ? (
              <motion.button
                key="clear"
                type="button"
                onClick={() => { onChange(''); ref.current?.focus() }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="btn btn-ghost !px-3 !py-2.5"
                aria-label="Clear link"
              >
                ✕
              </motion.button>
            ) : (
              <motion.button
                key="paste"
                type="button"
                onClick={paste}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-primary !px-4 !py-3"
              >
                Paste
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      <div id="url-msg" className="mt-2 min-h-5 px-2 text-sm" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {invalid ? (
            <motion.p key="err" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="font-medium text-[var(--danger-text)]">
              {message}
            </motion.p>
          ) : result.ok ? (
            <motion.p key="ok" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="truncate text-[var(--muted)]">
              <span className="font-semibold text-[var(--ok-text)]">✓ Ready</span> – scans open <span className="font-semibold text-[var(--text)]">{result.url}</span>
            </motion.p>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[var(--muted)]">
              Free forever. No signup. Your link never leaves your browser.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
