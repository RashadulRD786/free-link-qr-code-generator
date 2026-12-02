import type { CornerDotType, CornerSquareType, DotType } from 'qr-code-styling'
import type { QrStyle } from '../../lib/qrOptions'
import { Choice, Row } from './shared'

interface Props { style: QrStyle; patch: (p: Partial<QrStyle>) => void }

const dots: { id: DotType; label: string; radius: string }[] = [
  { id: 'square', label: 'Square', radius: '0' },
  { id: 'rounded', label: 'Rounded', radius: '35%' },
  { id: 'dots', label: 'Dots', radius: '50%' },
  { id: 'classy', label: 'Classy', radius: '0 55% 0 55%' },
  { id: 'classy-rounded', label: 'Classy+', radius: '30% 70% 30% 70%' },
  { id: 'extra-rounded', label: 'Soft', radius: '50% 50% 20% 50%' },
]

const eyes: { id: CornerSquareType; label: string; radius: string }[] = [
  { id: 'square', label: 'Square', radius: '0' },
  { id: 'extra-rounded', label: 'Rounded', radius: '38%' },
  { id: 'dot', label: 'Circle', radius: '50%' },
]

const pupils: { id: CornerDotType; label: string; radius: string }[] = [
  { id: 'square', label: 'Square', radius: '0' },
  { id: 'dot', label: 'Dot', radius: '50%' },
]

const DotGlyph = ({ r }: { r: string }) => (
  <span className="grid grid-cols-3 gap-[3px]" aria-hidden>
    {Array.from({ length: 9 }, (_, i) => (
      <i key={i} className="block h-[7px] w-[7px] bg-current" style={{ borderRadius: r, opacity: i === 4 || i === 1 ? 0.25 : 1 }} />
    ))}
  </span>
)

const EyeGlyph = ({ r }: { r: string }) => (
  <span className="grid h-8 w-8 place-items-center border-[5px] border-current" style={{ borderRadius: r }} aria-hidden>
    <i className="block h-2.5 w-2.5 bg-current" style={{ borderRadius: r === '0' ? '0' : '50%' }} />
  </span>
)

const PupilGlyph = ({ r }: { r: string }) => (
  <span className="grid h-8 w-8 place-items-center border-[3px] border-current/30" style={{ borderRadius: '30%' }} aria-hidden>
    <i className="block h-3.5 w-3.5 bg-current" style={{ borderRadius: r }} />
  </span>
)

export function ShapeTab({ style: s, patch }: Props) {
  return (
    <div className="space-y-6">
      <Row label="Dot style">
        <div role="radiogroup" aria-label="Dot style" className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {dots.map((d) => (
            <Choice key={d.id} group="dot" label={d.label} selected={s.dotType === d.id} onClick={() => patch({ dotType: d.id })}>
              <DotGlyph r={d.radius} />
            </Choice>
          ))}
        </div>
      </Row>

      <Row label="Corner frame">
        <div role="radiogroup" aria-label="Corner frame" className="grid grid-cols-3 gap-2.5">
          {eyes.map((d) => (
            <Choice key={d.id} group="frame" label={d.label} selected={s.cornerSquareType === d.id} onClick={() => patch({ cornerSquareType: d.id })}>
              <EyeGlyph r={d.radius} />
            </Choice>
          ))}
        </div>
      </Row>

      <Row label="Corner center">
        <div role="radiogroup" aria-label="Corner center" className="grid grid-cols-3 gap-2.5">
          {pupils.map((d) => (
            <Choice key={d.id} group="center" label={d.label} selected={s.cornerDotType === d.id} onClick={() => patch({ cornerDotType: d.id })}>
              <PupilGlyph r={d.radius} />
            </Choice>
          ))}
        </div>
      </Row>
    </div>
  )
}
