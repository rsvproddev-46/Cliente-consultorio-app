// Genera los iconos de la PWA (monograma MI) con la fuente Marcellus del prototipo.
// Uso: node herramientas/iconos.js   (desde la raíz del repo)
const { chromium } = require('playwright');
const path = require('path');
const root = path.resolve(__dirname, '..');
const font = '../ent/fonts/marcellus-400.woff2';
const fs = require('fs');
const tmp = path.join(root, 'herramientas', '_icono.html');
const html = (size, maskable) => {
  const pad = maskable ? 0.2 : 0.1;           // zona segura para iconos "maskable"
  const r = size * (0.5 - pad);
  return `<html><head><style>
  @font-face{font-family:M;src:url(${font}) format('woff2')}
  html,body{margin:0;width:${size}px;height:${size}px;background:${maskable ? '#1E3650' : 'transparent'}}
  </style></head><body>
  <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <rect width="100%" height="100%" fill="#1E3650" ${maskable ? '' : `rx="${size * 0.18}"`}/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#C6D9EA" stroke-width="${size * 0.018}"/>
    <text x="50%" y="50%" dy="0.35em" text-anchor="middle" font-family="M" font-size="${r * 0.82}" fill="#fff">MI</text>
  </svg></body></html>`;
};
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const out = [['icon-192.png', 192, false], ['icon-512.png', 512, false],
               ['maskable-512.png', 512, true], ['apple-touch-icon.png', 180, true]];
  for (const [name, size, mask] of out) {
    await p.setViewportSize({ width: size, height: size });
    fs.writeFileSync(tmp, html(size, mask));
    await p.goto('file://' + tmp);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(root, 'iconos', name), omitBackground: !mask });
  }
  await b.close();
  fs.unlinkSync(tmp);
  console.log('Iconos generados en iconos/');
})();
