/**
 * Rifà le foto del dispositivo dal modello v05 (24/12/2026), lo stesso del 3D del sito.
 * Viste: render trasparenti di «05_Asset video/v05/png», portati alla tela 1200×1500 e alla grandezza delle foto di prima.
 * Pedana: fondo già approvato (senza dispositivo) con sopra il render nuovo e un'ombra di contatto leggera.
 * Charm: tolto il moschettone tagliato a metà, restano anello e snodo.
 * Uso: node scripts/foto-v05.mjs <cartella v05/png> <cartella delle immagini di prima>
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const [, , PNG, PRIMA] = process.argv;
const LIB = '../VERA_libreria', VUOTO = { r: 0, g: 0, b: 0, alpha: 0 };
const ingombro = async (f) => {
  const { data, info } = await sharp(f).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
  let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[y * info.width + x] > 128) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
};
const VISTE = { front: '01-fronte', front34: '03-tre-quarti-destra', side: '04-lato', back34: '05-tre-quarti-retro' };
await mkdir(`${LIB}/02_prodotto/render-v05`, { recursive: true });
for (const colore of ['azzurro', 'fucsia', 'giallo', 'lime']) {
  for (const [vista, nome] of Object.entries(VISTE)) {
    const src = `${PNG}/VERA_${colore}_${nome}.png`, n = await ingombro(src);
    const v = await ingombro(`${PRIMA}/render/${colore}-${vista}.webp`);
    const pezzo = await sharp(src).extract({ left: n.x, top: n.y, width: n.w, height: n.h }).resize({ height: v.h }).png().toBuffer({ resolveWithObject: true });
    await sharp({ create: { width: 1200, height: 1500, channels: 4, background: VUOTO } })
      .composite([{ input: pezzo.data, left: Math.round((1200 - pezzo.info.width) / 2), top: v.y }])
      .webp({ quality: 86, alphaQuality: 100 }).toFile(`public/img/render/${colore}-${vista}.webp`);
    await sharp(`public/img/render/${colore}-${vista}.webp`).toFile(`${LIB}/02_prodotto/render-v05/${colore}-${vista}.webp`);
    if (vista !== 'front34') continue;
    // foto in studio: stessa posizione della composizione del 26/11 (render largo 668, x 130, y 208)
    const k = 668 / 1200, h = Math.round(v.h * k), base = Math.round(208 + (v.y + v.h) * k), cx = Math.round(130 + (v.x + v.w / 2) * k);
    const d = await sharp(src).extract({ left: n.x, top: n.y, width: n.w, height: n.h }).resize({ height: h }).png().toBuffer({ resolveWithObject: true });
    const ombra = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="928" height="1152"><ellipse cx="${cx}" cy="${base - 4}" rx="80" ry="11" fill="#000" opacity=".38"/></svg>`)).blur(9).png().toBuffer();
    const foto = await sharp(`${LIB}/02_prodotto/fondi-generati/fondo-${colore}-pedana-corretto.png`)
      .composite([{ input: ombra }, { input: d.data, left: Math.round(cx - d.info.width / 2), top: base - h }]).png().toBuffer();
    await sharp(foto).toFile(`${LIB}/02_prodotto/fondi-generati/composta-${colore}-v05.png`);
    await sharp(foto).webp({ quality: 80 }).toFile(`public/img/scheda/${colore}-pedana.webp`);
  }
}
for (const n of [1, 2, 3]) for (const t of ['opaco', 'traslucido']) {
  const f = `${PRIMA}/charm-vere/charm-${n}-${t}.webp`, m = await sharp(f).metadata();
  await sharp(f).extract({ left: 0, top: 182, width: m.width, height: m.height - 182 }).webp({ quality: 88, alphaQuality: 100 }).toFile(`public/img/charm-vere/charm-${n}-${t}.webp`);
}
