import { describe, expect, it } from 'vitest'
import { defaultStyle, presets, scanWarnings } from './qrOptions'

// Rounded/circular corner frames were found to fail strict QR scanners (OpenCV),
// so defaults and presets must stay on the square frame.
describe('scan-safe defaults', () => {
  it('default style uses a square corner frame', () => {
    expect(defaultStyle.cornerSquareType).toBe('square')
  })
  it('every preset resolves to a square corner frame', () => {
    for (const p of presets) {
      expect({ id: p.id, frame: p.style.cornerSquareType ?? defaultStyle.cornerSquareType }).toEqual({ id: p.id, frame: 'square' })
    }
  })
  it('warns when a rounded frame is chosen, not for the default', () => {
    expect(scanWarnings(defaultStyle, 20).some((w) => w.id === 'eyes')).toBe(false)
    expect(scanWarnings({ ...defaultStyle, cornerSquareType: 'extra-rounded' }, 20).some((w) => w.id === 'eyes')).toBe(true)
  })
})
