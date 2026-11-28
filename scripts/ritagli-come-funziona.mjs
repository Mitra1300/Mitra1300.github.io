// Ritagli statici per «Come funziona» (28/11/2026). Solo render della libreria (copiati in public/img/render/)
// e la slide 35 della presentazione: nessuna immagine generata. Uso: node scripts/ritagli-come-funziona.mjs
// I render sono 1200×1500: un ingrandimento più forte li sfoca, per ritagli più stretti servono render nuovi da Blender.
import sharp from 'sharp';
const R = 'public/img/render/';
const O = 'public/img/come-funziona/';
const tagli = [
  // passo 1: la rotella sul fianco (il disco scuro in basso a sinistra), centrata nel ritaglio
  ['fucsia-side.webp', 'rotella-fucsia.webp', { left: 232, top: 650, width: 400, height: 500 }],
  // passo 2: il dorso, dove stanno le dita; l'azzurro regge la luce meglio del giallo, che si bruciava
  ['azzurro-back34.webp', 'dorso-azzurro.webp', { left: 330, top: 380, width: 520, height: 650 }],
  ['lime-front.webp', 'fronte-lime.webp', { left: 375, top: 450, width: 480, height: 600 }],
  ['azzurro-exploded.webp', 'esploso-azzurro.webp', { left: 270, top: 200, width: 540, height: 500 }],
  ['fucsia-exploded.webp', 'esploso-fucsia.webp', { left: 270, top: 200, width: 540, height: 500 }],
];
for (const [da, a, r] of tagli) {
  const out = sharp(R + da).extract(r);
  if (r.width < 480) out.resize(480, 600, { kernel: 'lanczos3' });
  await out.webp({ quality: 88, alphaQuality: 100 }).toFile(O + a);
}
// schermo col logo: ritaglio quadrato attorno al cerchio della slide 35, poi maschera tonda (sharp ridimensiona prima di comporre: maschera a 512)
const slide = '../VERA_libreria/07_riferimenti/slide-presentazione/35-interfaccia.png';
const lato = 600;
const maschera = Buffer.from(`<svg width="${lato}" height="${lato}"><circle cx="${lato / 2}" cy="${lato / 2}" r="${lato / 2}" fill="#fff"/></svg>`);
const quadrato = await sharp(slide).extract({ left: 500, top: 170, width: lato, height: lato }).png().toBuffer();
await sharp(quadrato)
  .composite([{ input: await sharp(maschera).resize(512, 512).png().toBuffer(), blend: 'dest-in' }]).resize(512, 512).png().toFile('public/img/interfaccia/ui-logo.png');
await sharp('../VERA_libreria/02_prodotto/schermo-interfaccia/ui-messaggio-fucsia.png').toFile('public/img/interfaccia/ui-messaggio-fucsia.png');
console.log('fatto');
