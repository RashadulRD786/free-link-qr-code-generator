import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div className="label mb-2.5">{label}</div>
      {children}
    </div>
  )
}

export function ColorField({
  label, value, onChange,
}: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="field flex items-center gap-3 p-2 pr-3">
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} />
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold text-[var(--muted)]">{label}</span>
        <span className="block font-mono text-sm font-semibold uppercase">{value}</span>
      </span>
    </label>
  )
}

export function Toggle({
  label, hint, checked, onChange,
}: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <div className="text-sm font-semibold">{label}</div>
        {hint && <div className="text-xs text-[var(--muted)]">{hint}</div>}
      </div>
      <button type="button" role="switch" aria-checked={checked} aria-label={label} className="switch" onClick={() => onChange(!checked)} />
    </div>
  )
}

export function Slider({
  label, value, min, max, step = 1, format, onChange,
}: {
  label: string; value: number; min: number; max: number; step?: number
  format: (v: number) => string; onChange: (v: number) => void
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <span className="label">{label}</span>
        <span className="rounded-lg bg-[var(--field)] px-2 py-0.5 font-mono text-xs font-bold">{format(value)}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value} aria-label={label}
        style={{ ['--fill' as string]: `${pct}%` }}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

/** A selectable tile with a drawn glyph. */
export function Choice({
  group, selected, onClick, label, children,
}: { group: string; selected: boolean; onClick: () => void; label: string; children: ReactNode }) {
  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 500, damping: 26 }}
      className="relative flex flex-col items-center gap-2 rounded-2xl border bg-[var(--field)] px-2 py-3"
      style={{ borderColor: selected ? 'var(--a1)' : 'var(--border)' }}
    >
      {selected && (
        <motion.span
          layoutId={`choice-ring-${group}`}
          className="absolute inset-0 rounded-2xl"
          style={{ boxShadow: '0 0 0 3px rgba(99,102,241,0.25)', background: 'rgba(99,102,241,0.07)' }}
          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
        />
      )}
      <span className="relative text-[var(--text)]">{children}</span>
      <span className={`relative text-[11px] font-bold ${selected ? 'text-[var(--a1)]' : 'text-[var(--muted)]'}`}>{label}</span>
    </motion.button>
  )
}
