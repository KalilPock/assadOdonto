// Gera public/og-assad.jpg (1200x630) a partir da foto de recepção e da marca.
// Uso: npm run og
// Troque BACKGROUND pela foto da fachada quando o material oficial chegar.
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const W = 1200;
const H = 630;
const BACKGROUND = 'src/assets/clinica/recepcao.jpg';
const OUTPUT = 'public/og-assad.jpg';

const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#141414" stop-opacity="0.94"/>
      <stop offset="0.55" stop-color="#141414" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#141414" stop-opacity="0.28"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  <text x="80" y="318" font-family="DejaVu Serif" font-size="62" font-weight="bold" fill="#FAF8F4">Assad Odontologia</text>
  <text x="80" y="386" font-family="DejaVu Serif" font-size="62" font-weight="bold" fill="#FAF8F4">e Saúde</text>
  <rect x="82" y="424" width="96" height="4" fill="#B58932"/>
  <text x="80" y="490" font-family="DejaVu Sans" font-size="28" fill="#E2DACB">Dentista particular em Curitiba</text>
  <text x="80" y="562" font-family="DejaVu Sans" font-size="22" font-weight="bold" fill="#B58932" letter-spacing="1.5">assadodontologia.com.br</text>
</svg>`;

const mark = await sharp(readFileSync('public/logo-mark.svg')).resize(76, 76).png().toBuffer();

const info = await sharp(BACKGROUND)
  .rotate()
  .resize(W, H, { fit: 'cover', position: 'attention' })
  .composite([
    { input: Buffer.from(overlay), top: 0, left: 0 },
    { input: mark, top: 64, left: 80 },
  ])
  .flatten({ background: '#141414' })
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(OUTPUT);

console.log(`${OUTPUT} ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}KB`);
