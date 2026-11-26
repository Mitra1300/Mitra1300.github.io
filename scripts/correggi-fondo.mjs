// Porta un fondo generato verso un colore del brand senza rigenerarlo.
// Tinta e saturazione diventano quelle del brand; la luce (ombre e sfumature) resta, compressa nelle zone scure
// così la pedana non diventa bordeaux.
// Uso: node scripts/correggi-fondo.mjs <entrata.png> <uscita.png> <#hex> [pendenzaScuri] [pendenzaChiari]
import sharp from 'sharp';

const [entrata, uscita, hex = '#F82DBB', pScuri = '0.4', pChiari = '0.8'] = process.argv.slice(2);

const rgbHsl = (r, g, b) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
};
const hslRgb = (h, s, l) => {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r, g, b].map((v) => Math.round(Math.min(1, Math.max(0, v + m)) * 255));
};

const n = parseInt(hex.slice(1), 16);
const [hB, sB, lB] = rgbHsl(n >> 16, (n >> 8) & 255, n & 255);

const { data, info } = await sharp(entrata).removeAlpha().raw().toBuffer({ resolveWithObject: true });
// luminosità media del fondale (fascia alta dell'immagine): diventa la luminosità del brand
let somma = 0, conta = 0;
for (let y = 0; y < info.height * 0.5; y += 4) for (let x = 0; x < info.width; x += 4) {
  const i = (y * info.width + x) * 3; somma += rgbHsl(data[i], data[i + 1], data[i + 2])[2]; conta++;
}
const lMedia = somma / conta;
for (let i = 0; i < data.length; i += 3) {
  const l = rgbHsl(data[i], data[i + 1], data[i + 2])[2];
  const d = l - lMedia;
  const l2 = lB + d * (d < 0 ? Number(pScuri) : Number(pChiari));
  const [r, g, b] = hslRgb(hB, sB, Math.min(0.92, Math.max(0.08, l2)));
  data[i] = r; data[i + 1] = g; data[i + 2] = b;
}
await sharp(data, { raw: info }).png().toFile(uscita);
console.log('fatto', uscita, 'luminosità media fondale', lMedia.toFixed(3), '→', lB.toFixed(3));
