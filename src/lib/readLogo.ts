export const MAX_LOGO_BYTES = 4 * 1024 * 1024
const ACCEPTED = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/gif']

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result))
    r.onerror = () => reject(new Error('Could not read that file'))
    r.readAsDataURL(file)
  })
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('That image could not be opened'))
    img.src = src
  })
}

/** Validates a logo file and downsizes big rasters so previews and exports stay fast. */
export async function readLogo(file: File): Promise<string> {
  if (!ACCEPTED.includes(file.type)) throw new Error('Please choose a PNG, JPG, WebP, GIF or SVG image')
  if (file.size > MAX_LOGO_BYTES) throw new Error('That image is over 4 MB – try a smaller one')

  const dataUrl = await fileToDataUrl(file)
  if (file.type === 'image/svg+xml') return dataUrl

  const img = await loadImage(dataUrl)
  const max = 512
  const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight))
  if (scale === 1 && file.type === 'image/png') return dataUrl

  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/png')
}
