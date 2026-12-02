import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState, type KeyboardEvent } from 'react'
import type { QrStyle } from '../lib/qrOptions'
import { ColorsTab } from './controls/ColorsTab'
import { LogoTab } from './controls/LogoTab'
import { ShapeTab } from './controls/ShapeTab'

interface Props {
  style: QrStyle
  patch: (p: Partial<QrStyle>) => void
  reset: () => void
  notify: (text: string, kind?: 'ok' | 'error') => void
}

const tabs = [
  { id: 'colors', label: 'Colors', icon: '🎨' },
  { id: 'shape', label: 'Shape', icon: '◼︎' },
  { id: 'logo', label: 'Logo', icon: '🖼️' },
] as const
type TabId = (typeof tabs)[number]['id']

export function ControlPanel({ style, patch, reset, notify }: Props) {
  const [tab, setTab] = useState<TabId>('colors')
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  function onTabKey(e: KeyboardEvent, i: number) {
    let next = -1
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    if (next < 0) return
    e.preventDefault()
    setTab(tabs[next].id)
    tabRefs.current[tabs[next].id]?.focus()
  }

  return (
    <section className="glass p-5 sm:p-7" aria-label="Customize your QR code">
      <div className="mb-6 flex items-center justify-between gap-2">
        <div role="tablist" aria-label="Customization sections" className="flex min-w-0 gap-0.5 rounded-2xl bg-[var(--field)] p-1 sm:gap-1 sm:p-1.5">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { tabRefs.current[t.id] = el }}
              tabIndex={tab === t.id ? 0 : -1}
              onKeyDown={(e) => onTabKey(e, i)}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className="relative rounded-xl px-2.5 py-2 text-sm font-bold sm:px-5"
            >
              {tab === t.id && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-xl bg-[var(--surface-solid)] shadow-md" transition={{ type: 'spring', stiffness: 450, damping: 34 }} />
              )}
              <span className={`relative flex items-center gap-1.5 ${tab === t.id ? 'text-[var(--accent-text)]' : 'text-[var(--muted)]'}`}>
                <span aria-hidden>{t.icon}</span>{t.label}
              </span>
            </button>
          ))}
        </div>
        <button type="button" onClick={reset} className="shrink-0 text-sm font-semibold text-[var(--muted)] underline-offset-4 hover:text-[var(--accent-text)] hover:underline">
          Reset
        </button>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {tab === 'colors' && <ColorsTab style={style} patch={patch} />}
          {tab === 'shape' && <ShapeTab style={style} patch={patch} />}
          {tab === 'logo' && <LogoTab style={style} patch={patch} notify={notify} />}
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
