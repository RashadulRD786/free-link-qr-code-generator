import { motion } from 'framer-motion'
import { useCallback, useMemo, useState } from 'react'
import { Background } from './components/Background'
import { ControlPanel } from './components/ControlPanel'
import { DownloadBar } from './components/DownloadBar'
import { Header } from './components/Header'
import { Landing } from './components/Landing'
import { QrPreview } from './components/QrPreview'
import { Toasts } from './components/Toasts'
import { UrlInput } from './components/UrlInput'
import { useDebounce } from './hooks/useDebounce'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'
import { defaultStyle, scanWarnings, type QrStyle } from './lib/qrOptions'
import { normalizeUrl } from './lib/validateUrl'

const rise = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
})

export default function App() {
  const { theme, toggle } = useTheme()
  const { toasts, push } = useToast()
  const [input, setInput] = useState('')
  // Persist look-and-feel (but never the logo – data URLs are too large for localStorage).
  const [saved, setSaved] = useLocalStorage<QrStyle>('qr-style-v2', defaultStyle)
  const [logo, setLogo] = useState<string | null>(null)
  const style = useMemo<QrStyle>(() => ({ ...saved, logo }), [saved, logo])

  const patch = useCallback(
    (p: Partial<QrStyle>) => {
      if ('logo' in p) setLogo(p.logo ?? null)
      const { logo: _ignored, ...rest } = p
      void _ignored
      if (Object.keys(rest).length) setSaved((s) => ({ ...s, ...rest, logo: null }))
    },
    [setSaved],
  )
  const reset = useCallback(() => {
    setSaved(defaultStyle)
    setLogo(null)
  }, [setSaved])

  const debounced = useDebounce(input, 300)
  const result = useMemo(() => normalizeUrl(debounced), [debounced])
  // Show validation instantly for the "empty" state, but wait for the debounce otherwise.
  const liveResult = input.trim() === '' ? normalizeUrl('') : result
  const url = liveResult.ok && input.trim() ? liveResult.url : null
  const warnings = useMemo(() => scanWarnings(style, url?.length ?? 0), [style, url])

  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-xl bg-[var(--surface-solid)] font-bold text-[var(--text)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:px-5 focus:py-3 focus:shadow-xl"
      >
        Skip to the QR code maker
      </a>
      <Background />
      <Header theme={theme} onToggle={toggle} />

      <main id="main" tabIndex={-1} className="outline-none">
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8">
        <motion.div {...rise(0)} className="mx-auto mb-10 mt-4 max-w-3xl text-center sm:mt-8">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-bold text-[var(--muted)] backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> 100% free · No signup · Never expires
          </span>
          <h1 className="text-[2.4rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
            Turn any link into a <span className="text-grad">beautiful QR code</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-[var(--muted)] sm:text-lg">
            Paste a URL, add your logo, make it yours. Everything happens in your browser, so your links stay private.
          </p>
        </motion.div>

        <div className="workspace">
          <motion.div {...rise(1)} className="area-input">
            <UrlInput value={input} onChange={setInput} result={liveResult} onError={(m) => push(m, 'error')} />
          </motion.div>

          <motion.div {...rise(2)} className="area-preview lg:sticky lg:top-6 lg:self-start">
            <div className="space-y-4">
              <QrPreview url={url} style={style} warnings={warnings} />
              <DownloadBar url={url} style={style} notify={push} />
            </div>
          </motion.div>

          <motion.div {...rise(3)} className="area-controls">
            <ControlPanel style={style} patch={patch} reset={reset} notify={push} />
          </motion.div>
        </div>
      </div>

      <Landing />
      </main>

      <footer className="mx-auto max-w-6xl border-t border-[var(--border)] px-5 py-8 text-center text-sm text-[var(--muted)] sm:px-8">
        <nav aria-label="Footer" className="mb-3 flex justify-center gap-5 font-semibold">
          <a href="#how-it-works" className="hover:text-[var(--accent-text)]">How it works</a>
          <a href="#features" className="hover:text-[var(--accent-text)]">Features</a>
          <a href="#faq" className="hover:text-[var(--accent-text)]">FAQ</a>
        </nav>
        QR codes are generated on your device and your link is stored in the code itself.
      </footer>

      <Toasts toasts={toasts} />
    </>
  )
}
