import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { readLogo } from '../../lib/readLogo'
import type { QrStyle } from '../../lib/qrOptions'
import { Slider, Toggle } from './shared'

interface Props {
  style: QrStyle
  patch: (p: Partial<QrStyle>) => void
  notify: (text: string, kind?: 'ok' | 'error') => void
}

export function LogoTab({ style: s, patch, notify }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)

  async function handle(file?: File) {
    if (!file) return
    try {
      patch({ logo: await readLogo(file) })
      notify('Logo added')
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Could not use that image', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <motion.div
        onDragOver={(e) => { e.preventDefault(); setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); handle(e.dataTransfer.files[0]) }}
        animate={over ? { scale: 1.02 } : { scale: 1 }}
        className="relative grid place-items-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors"
        style={{ borderColor: over ? 'var(--a1)' : 'var(--border)', background: over ? 'rgba(99,102,241,0.08)' : 'var(--field)' }}
      >
        {over && <span className="absolute inset-0 animate-ping rounded-2xl border-2 border-[var(--a1)] opacity-30" aria-hidden />}
        <AnimatePresence mode="wait" initial={false}>
          {s.logo ? (
            <motion.div key="has" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }} className="flex flex-col items-center gap-3">
              <img src={s.logo} alt="Your logo" className="h-20 w-20 rounded-2xl bg-white object-contain p-2 shadow-lg" />
              <div className="flex gap-2">
                <button type="button" className="btn btn-ghost !px-3 !py-2 text-sm" onClick={() => inputRef.current?.click()}>Replace</button>
                <button type="button" className="btn btn-ghost !px-3 !py-2 text-sm text-[var(--danger-text)]" onClick={() => patch({ logo: null })}>Remove</button>
              </div>
            </motion.div>
          ) : (
            <motion.button key="none" type="button" onClick={() => inputRef.current?.click()} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex cursor-pointer flex-col items-center gap-2">
              <motion.span animate={{ y: [0, -5, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} className="grid h-14 w-14 place-items-center rounded-2xl text-2xl text-white" style={{ background: 'var(--grad)' }} aria-hidden>
                ＋
              </motion.span>
              <span className="font-bold">Drop your logo here</span>
              <span className="text-sm text-[var(--muted)]">or click to browse · PNG, JPG, SVG, WebP · up to 4 MB</span>
            </motion.button>
          )}
        </AnimatePresence>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
          className="sr-only"
          tabIndex={-1}
          aria-label="Upload logo"
          onChange={(e) => { handle(e.target.files?.[0]); e.target.value = '' }}
        />
      </motion.div>

      <AnimatePresence initial={false}>
        {s.logo && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-5 overflow-hidden">
            <Slider label="Logo size" value={Math.round(s.logoSize * 100)} min={15} max={35} format={(v) => `${v}%`} onChange={(v) => patch({ logoSize: v / 100 })} />
            <Toggle label="Clear space behind logo" hint="Removes dots under the logo so it stays crisp" checked={s.hideLogoBg} onChange={(v) => patch({ hideLogoBg: v })} />
            <p className="text-xs text-[var(--muted)]">Tip: with a logo we automatically switch to maximum error correction so the code still scans.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
