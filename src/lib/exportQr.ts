import QRCodeStyling from 'qr-code-styling'
import { buildOptions, type QrStyle } from './qrOptions'

export type ExportFormat = 'png' | 'svg'

export async function renderBlob(
  data: string,
  style: QrStyle,
  format: ExportFormat,
  size: number,
): Promise<Blob> {
  const qr = new QRCodeStyling(
    buildOptions(data, style, { size, type: format === 'svg' ? 'svg' : 'canvas' }),
  )
  const raw = await qr.getRawData(format)
  if (!raw) throw new Error('Could not render QR code')
  return raw as Blob
}

export function filenameFor(url: string, format: ExportFormat): string {
  let host = 'qr-code'
  try {
    host = new URL(url).hostname.replace(/^www\./, '').replace(/[^a-z0-9]+/gi, '-')
  } catch {
    /* keep default */
  }
  return `qr-${host}.${format}`
}

export function saveBlob(blob: Blob, filename: string) {
  const href = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = href
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(href), 1000)
}

export async function copyPngToClipboard(blob: Blob) {
  if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
    throw new Error('Clipboard images are not supported in this browser')
  }
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
}
