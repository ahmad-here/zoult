// Generates the favicon (app/icon.png) and social share image (public/images/og-image.png)
// in the brand palette: black, grey and white with a neon green accent. Run: node scripts/generate-brand-images.mjs
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..')

// The Z mark: same geometry as components/Logo (viewBox 0 0 128 128).
const Z = ['M17 9H112L100 31H17Z', 'M67 37H111L61 92H17Z', 'M28 98H111V120H16Z']
const mark = (fill) => Z.map((d) => `<path d="${d}" fill="${fill}"/>`).join('')

const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 128 128">
  <rect width="128" height="128" fill="#000"/>
  <g transform="translate(20 20) scale(0.6875)">${mark('#B4E300')}</g>
</svg>`

const font = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#000"/>
  <g transform="translate(96 150) scale(2.6)">
    <g transform="translate(4 4)" fill="none" stroke="#595959" stroke-width="1.5">${Z.map((d) => `<path d="${d}"/>`).join('')}</g>
    ${mark('#B4E300')}
  </g>
  <text x="520" y="290" font-family="${font}" font-size="76" font-weight="800" fill="#fff">Zoult</text>
  <text x="520" y="375" font-family="${font}" font-size="76" font-weight="800" fill="#fff">Developers</text>
  <text x="522" y="450" font-family="${font}" font-size="30" fill="#a6a6a6">Web, mobile and custom software</text>
  <rect x="0" y="618" width="1200" height="12" fill="#B4E300"/>
</svg>`

await sharp(Buffer.from(icon)).resize(512, 512).png().toFile(path.join(root, 'app', 'icon.png'))
await sharp(Buffer.from(og)).png().toFile(path.join(root, 'public', 'images', 'og-image.png'))
console.log('brand images: app/icon.png, public/images/og-image.png')
