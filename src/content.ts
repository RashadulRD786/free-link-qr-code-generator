// Single source of truth for landing copy AND search-engine structured data.
// vite.config.ts imports this to build the JSON-LD, so the visible FAQ and the
// FAQ that Google reads can never drift apart.
import { APP_NAME } from './config'

export const SEO = {
  title: `Free QR Code Generator with Logo | ${APP_NAME}`,
  description:
    'Paste a link and get a free QR code instantly. Add your logo, choose colors and shapes, and download as PNG or SVG. No signup, no watermark, no expiry.',
}

export const STEPS = [
  { icon: '🔗', title: 'Paste your link', text: 'Drop in any web address. We add https:// for you and check it looks right.' },
  { icon: '🎨', title: 'Make it yours', text: 'Pick colors, try a gradient, change the dot shapes and add your logo. The preview updates live.' },
  { icon: '⬇️', title: 'Download and share', text: 'Save a PNG for screens or an SVG for print, or copy the image straight into your design.' },
]

export const FEATURES = [
  { icon: '💸', title: 'Free, really', text: 'No signup, no watermark, no limits on how many codes you make.' },
  { icon: '🖼️', title: 'Your logo in the middle', text: 'Upload a logo and we keep the code scannable with extra error correction.' },
  { icon: '🌈', title: 'Colors and shapes', text: 'Gradients, rounded dots, custom corners and one-click style presets.' },
  { icon: '📐', title: 'Print-ready SVG', text: 'Vector files stay sharp on posters, packaging and business cards.' },
  { icon: '🔒', title: 'Private by design', text: 'Your link and logo are processed in your browser and never uploaded.' },
  { icon: '♾️', title: 'Never expires', text: 'The link is built into the code itself, so it works as long as your page does.' },
]

export const FAQ = [
  {
    q: 'Is this QR code generator really free?',
    a: 'Yes. You can create as many QR codes as you like, with your own logo and colors, and download them without signing up. There is no watermark and no trial period.',
  },
  {
    q: 'Do the QR codes expire?',
    a: 'No. These are static QR codes: your link is stored directly inside the pattern, so the code keeps working for as long as the page it points to stays online. It does not depend on our website.',
  },
  {
    q: 'Can I change the link or see scan counts later?',
    a: 'No. A static code cannot be edited after you print it, and it does not track scans. If you need to change the destination later, make a new code, or point the code at a page you control that you can update.',
  },
  {
    q: 'How do I add my logo to a QR code?',
    a: 'Open the Logo tab, then drop in a PNG, JPG, WebP or SVG file. Use the size slider to keep the logo under about 30% of the code. We automatically switch to the highest error correction level so the code still scans.',
  },
  {
    q: 'Should I download PNG or SVG?',
    a: 'Use PNG for websites, slides and social posts. Use SVG for print, since it scales to any size without getting blurry. For PNG, 1024 px or larger is a good choice for printing.',
  },
  {
    q: 'Will my QR code scan reliably?',
    a: 'Standard phone cameras read these codes. For the best results, keep strong contrast (a dark code on a light background), keep the logo small, and test the code with your phone before printing. We show a warning if your colors or logo size might cause problems.',
  },
  {
    q: 'Is my link kept private?',
    a: 'Yes. The QR code is generated entirely in your browser. The link you paste and the logo you upload are not sent to our servers.',
  },
  {
    q: 'Can I use the QR codes for my business?',
    a: 'Yes. The codes you create are yours to use anywhere, including print, packaging, menus and business cards.',
  },
]
