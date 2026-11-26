// Compone le foto in studio delle schede: fondo corretto (generato, senza VERA) + render vero sopra.
// Il render ha già la sua ombra di contatto: qui la si attenua, perché sulla pedana risultava troppo scura.
// Ombra = pixel grigi e scuri nella parte bassa del render (dalla riga del 70% in giù); più in alto i pixel scuri
// sono lo schermo nero del dispositivo e non si toccano. Il guscio è colorato (saturazione alta) e resta com'è.
// Uso: node scripts/componi-studio.mjs [fattoreOmbra=0.3] [colori=fucsia,lime,giallo,azzurro]
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const [fattore = '0.3', elenco = 'fucsia,lime,giallo,azzurro'] = process.argv.slice(2);
const LIB = '../VERA_libreria/02_prodotto';
const POSIZIONE = { larghezza: 668, x: 130, y: 208 }; // la stessa della composizione approvata (PROVENIENZA.md)

for (const colore of elenco.split(',')) {
  const { data, info } = await sharp(`${LIB}/render-scontornati/${colore}-front34.webp`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const inizioOmbra = Math.round(info.height * 0.7);
  let attenuati = 0;
  for (let y = inizioOmbra; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    const i = (y * info.width + x) * 4;
    if (data[i + 3] < 4) continue;
    const mx = Math.max(data[i], data[i + 1], data[i + 2]), mn = Math.min(data[i], data[i + 1], data[i + 2]);
    const saturazione = mx ? (mx - mn) / mx : 0;
    // grigio e scuro: è ombra. La sfumatura tra 0,18 e 0,3 di saturazione evita un bordo netto col guscio.
    // Molto scuro (sotto 90) è ombra anche se un po' colorato: al buio la saturazione sale da sola (linea di contatto)
    const peso = mx < 90 || saturazione < 0.18 ? 1 : saturazione < 0.3 ? (0.3 - saturazione) / 0.12 : 0;
    if (peso && mx < 140) { data[i + 3] = Math.round(data[i + 3] * (1 - peso * (1 - Number(fattore)))); attenuati++; }
  }
  const render = await sharp(data, { raw: info }).resize({ width: POSIZIONE.larghezza }).png().toBuffer();
  const composta = sharp(`${LIB}/fondi-generati/fondo-${colore}-pedana-corretto.png`).composite([{ input: render, left: POSIZIONE.x, top: POSIZIONE.y }]);
  const png = await composta.png().toBuffer();
  await sharp(png).toFile(`${LIB}/fondi-generati/composta-${colore}.png`);
  mkdirSync('public/img/scheda', { recursive: true });
  await sharp(png).webp({ quality: 80 }).toFile(`public/img/scheda/${colore}-pedana.webp`);
  console.log(colore, 'pixel d’ombra attenuati:', attenuati, '→ ombra al', Math.round(Number(fattore) * 100) + '%');
}
