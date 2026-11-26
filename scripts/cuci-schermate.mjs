// Cuce in un'immagine unica i pezzi di pagina scattati scorrendo (screenshot-consegna.sh).
// Uso: node scripts/cuci-schermate.mjs <cartella-pezzi> <uscita.png> <altezzaPaginaCss> <larghezzaFinestraCss>
// La scala (pixel della cattura per pixel CSS) si ricava dalla larghezza vera della cattura: con lo schermo di Windows
// ingrandito (es. 125%) le catture sono più grandi dei pixel della pagina.
// Nella cartella: pezzo-<scrollY>.png, uno per posizione di scorrimento. I pezzi successivi coprono i precedenti.
import sharp from 'sharp';
import { readdirSync } from 'node:fs';

const [cartella, uscita, altezzaCss, larghezzaCss] = process.argv.slice(2);
const pezzi = readdirSync(cartella).filter((f) => /^pezzo-\d+\.png$/.test(f))
  .map((f) => ({ f, y: Number(f.match(/\d+/)[0]) })).sort((a, b) => a.y - b.y);
if (!pezzi.length) throw new Error('nessun pezzo in ' + cartella);
const primo = await sharp(`${cartella}/${pezzi[0].f}`).metadata();
const larghezza = primo.width;
const k = larghezza / Number(larghezzaCss);
const altezza = Math.round(Number(altezzaCss) * k);
const strati = [];
for (const p of pezzi) {
  const m = await sharp(`${cartella}/${p.f}`).metadata();
  const top = Math.round(p.y * k);
  if (top >= altezza) continue;
  const h = Math.min(m.height, altezza - top);
  strati.push({ input: await sharp(`${cartella}/${p.f}`).extract({ left: 0, top: 0, width: Math.min(m.width, larghezza), height: h }).toBuffer(), left: 0, top });
}
await sharp({ create: { width: larghezza, height: altezza, channels: 3, background: '#ffffff' } }).composite(strati).png().toFile(uscita);
console.log('cucita', uscita, larghezza + '×' + altezza, pezzi.length, 'pezzi');
