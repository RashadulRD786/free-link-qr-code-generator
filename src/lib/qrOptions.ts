import type {
  CornerDotType,
  CornerSquareType,
  DotType,
  Options,
} from 'qr-code-styling'

export interface QrStyle {
  dotType: DotType
  cornerSquareType: CornerSquareType
  cornerDotType: CornerDotType
  fgColor: string
  fgColor2: string
  useGradient: boolean
  gradientAngle: number
  cornerColor: string | null // null = follow the foreground
  bgColor: string
  transparentBg: boolean
  logo: string | null // data URL
  logoSize: number // 0.15 – 0.35 (share of QR width)
  hideLogoBg: boolean
}

// NOTE: rounded/circular corner frames fail strict scanners (verified with OpenCV),
// so every default and preset uses square frames. Round dots and round centers are fine.
export const defaultStyle: QrStyle = {
  dotType: 'rounded',
  cornerSquareType: 'square',
  cornerDotType: 'dot',
  fgColor: '#1e1b4b',
  fgColor2: '#6366f1',
  useGradient: false,
  gradientAngle: 45,
  cornerColor: null,
  bgColor: '#ffffff',
  transparentBg: false,
  logo: null,
  logoSize: 0.25,
  hideLogoBg: true,
}

export interface Preset {
  id: string
  name: string
  style: Partial<QrStyle>
}

export const presets: Preset[] = [
  {
    id: 'classic',
    name: 'Classic',
    style: { fgColor: '#111827', useGradient: false, cornerColor: null, bgColor: '#ffffff', transparentBg: false, dotType: 'square', cornerSquareType: 'square', cornerDotType: 'square' },
  },
  {
    id: 'indigo',
    name: 'Indigo',
    style: { fgColor: '#1e1b4b', fgColor2: '#6366f1', useGradient: false, cornerColor: null, bgColor: '#ffffff', transparentBg: false, dotType: 'rounded', cornerSquareType: 'square', cornerDotType: 'dot' },
  },
  {
    id: 'ocean',
    name: 'Ocean',
    style: { fgColor: '#0c4a6e', fgColor2: '#0891b2', useGradient: true, gradientAngle: 45, cornerColor: '#0c4a6e', bgColor: '#f0f9ff', transparentBg: false, dotType: 'dots', cornerSquareType: 'square', cornerDotType: 'dot' },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    style: { fgColor: '#be123c', fgColor2: '#ea580c', useGradient: true, gradientAngle: 135, cornerColor: '#9f1239', bgColor: '#fff7ed', transparentBg: false, dotType: 'classy-rounded', cornerSquareType: 'square', cornerDotType: 'dot' },
  },
  {
    id: 'forest',
    name: 'Forest',
    style: { fgColor: '#14532d', fgColor2: '#65a30d', useGradient: true, gradientAngle: 90, cornerColor: '#14532d', bgColor: '#f7fee7', transparentBg: false, dotType: 'classy', cornerSquareType: 'square', cornerDotType: 'square' },
  },
  {
    id: 'grape',
    name: 'Grape',
    style: { fgColor: '#6d28d9', fgColor2: '#db2777', useGradient: true, gradientAngle: 45, cornerColor: '#4c1d95', bgColor: '#faf5ff', transparentBg: false, dotType: 'extra-rounded', cornerSquareType: 'square', cornerDotType: 'dot' },
  },
]

export function buildOptions(
  data: string,
  s: QrStyle,
  opts: { size: number; type: 'svg' | 'canvas' },
): Options {
  const { size, type } = opts
  const dotsColorOptions = s.useGradient
    ? {
        gradient: {
          type: 'linear' as const,
          rotation: (s.gradientAngle * Math.PI) / 180,
          colorStops: [
            { offset: 0, color: s.fgColor },
            { offset: 1, color: s.fgColor2 },
          ],
        },
      }
    : { color: s.fgColor }
  const cornerColor = s.cornerColor ?? s.fgColor

  return {
    width: size,
    height: size,
    type,
    data,
    margin: Math.round(size * 0.04),
    image: s.logo ?? undefined,
    qrOptions: { errorCorrectionLevel: s.logo ? 'H' : 'Q' },
    imageOptions: {
      hideBackgroundDots: s.hideLogoBg,
      imageSize: s.logoSize,
      margin: Math.round(size * 0.01),
      crossOrigin: 'anonymous',
    },
    dotsOptions: { type: s.dotType, ...dotsColorOptions },
    backgroundOptions: { color: s.transparentBg ? 'transparent' : s.bgColor },
    cornersSquareOptions: { type: s.cornerSquareType, color: cornerColor },
    cornersDotOptions: { type: s.cornerDotType, color: cornerColor },
  }
}

/* ---------- scannability helpers ---------- */

function luminance(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex)
  if (!m) return 0
  const n = parseInt(m[1], 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2]
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

export type Warning = { id: string; text: string }

export function scanWarnings(s: QrStyle, urlLength: number): Warning[] {
  const out: Warning[] = []
  const colors = s.useGradient ? [s.fgColor, s.fgColor2] : [s.fgColor]
  if (!s.transparentBg) {
    const worst = Math.min(...colors.map((c) => contrastRatio(c, s.bgColor)))
    if (worst < 3) {
      out.push({ id: 'contrast', text: 'Low contrast between the code and background – it may not scan. Use a darker code on a lighter background.' })
    } else if (colors.some((c) => luminance(c) > luminance(s.bgColor))) {
      out.push({ id: 'inverted', text: 'Light code on a dark background is not read by some scanners. Dark on light is safest.' })
    }
  }
  if (s.cornerSquareType !== 'square') {
    out.push({ id: 'eyes', text: 'Rounded corner frames look great but some phone cameras cannot read them. Choose the square frame for the most reliable scan.' })
  }
  if (s.logo && s.logoSize > 0.3) {
    out.push({ id: 'logo', text: 'A large logo hides more of the code. Keep it under 30% for reliable scanning.' })
  }
  if (urlLength > 120) {
    out.push({ id: 'long', text: 'Long links make a dense code that is harder to scan. Consider a shorter URL.' })
  }
  return out
}
