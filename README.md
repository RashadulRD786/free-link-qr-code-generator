# Free Link QR

Paste a link, get a QR code instantly. Add your logo, pick colors and shapes, download PNG or SVG.

- **Static QR codes**: the URL is encoded directly in the code, so it never expires and needs no server.
- **Private**: everything is generated in the browser; links and logos never leave the device.

## Develop

```bash
npm install
npm run dev      # local dev server
npm test         # unit tests
npm run build    # type-check + production build into dist/
```

Stack: Vite, React, TypeScript, Tailwind CSS v4, Framer Motion, `qr-code-styling`.
The product name lives in `src/config.ts`.

## SEO

Titles, descriptions, FAQ copy and structured data (JSON-LD) all come from `src/content.ts`.
Set your public address when building so canonical/share URLs and `sitemap.xml` are generated:

```bash
VITE_SITE_URL=https://your-domain.com npm run build
```

Without it, those URL-based tags are left out instead of pointing at a wrong address.
The social share image is `public/og-image.png` (1200x630).
