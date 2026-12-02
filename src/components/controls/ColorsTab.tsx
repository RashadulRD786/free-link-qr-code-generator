import { motion } from 'framer-motion'
import { presets, type QrStyle } from '../../lib/qrOptions'
import { ColorField, Row, Slider, Toggle } from './shared'

interface Props { style: QrStyle; patch: (p: Partial<QrStyle>) => void }

export function ColorsTab({ style: s, patch }: Props) {
  return (
    <div className="space-y-6">
      <Row label="Quick styles">
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {presets.map((p) => {
            const a = p.style.fgColor!
            const b = p.style.useGradient ? p.style.fgColor2! : a
            return (
              <motion.button
                key={p.id}
                type="button"
                onClick={() => patch({ ...p.style, logo: s.logo })}
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                className="flex flex-col items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--field)] p-2.5"
                aria-label={`Apply ${p.name} style`}
              >
                <span
                  className="h-9 w-9 rounded-xl ring-4"
                  style={{ background: `linear-gradient(135deg, ${a}, ${b})`, ['--tw-ring-color' as string]: p.style.bgColor }}
                />
                <span className="text-[11px] font-bold text-[var(--muted)]">{p.name}</span>
              </motion.button>
            )
          })}
        </div>
      </Row>

      <Row label="Code color">
        <div className="grid gap-3 sm:grid-cols-2">
          <ColorField label={s.useGradient ? 'Gradient start' : 'Foreground'} value={s.fgColor} onChange={(v) => patch({ fgColor: v })} />
          {s.useGradient && <ColorField label="Gradient end" value={s.fgColor2} onChange={(v) => patch({ fgColor2: v })} />}
        </div>
        <div className="mt-4 space-y-4">
          <Toggle label="Gradient" hint="Blend two colors across the code" checked={s.useGradient} onChange={(v) => patch({ useGradient: v })} />
          {s.useGradient && (
            <Slider label="Angle" value={s.gradientAngle} min={0} max={360} step={15} format={(v) => `${v}°`} onChange={(v) => patch({ gradientAngle: v })} />
          )}
        </div>
      </Row>

      <Row label="Corner eyes">
        <div className="space-y-4">
          <Toggle
            label="Custom eye color"
            hint="Make the three corner markers stand out"
            checked={s.cornerColor !== null}
            onChange={(v) => patch({ cornerColor: v ? s.fgColor : null })}
          />
          {s.cornerColor !== null && (
            <ColorField label="Eye color" value={s.cornerColor} onChange={(v) => patch({ cornerColor: v })} />
          )}
        </div>
      </Row>

      <Row label="Background">
        <div className="space-y-4">
          {!s.transparentBg && <ColorField label="Background" value={s.bgColor} onChange={(v) => patch({ bgColor: v })} />}
          <Toggle label="Transparent background" hint="Great for placing on your own design" checked={s.transparentBg} onChange={(v) => patch({ transparentBg: v })} />
        </div>
      </Row>
    </div>
  )
}
