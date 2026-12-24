/** Le 72 emoji dei charm (slide 44 della presentazione del 22/12/2026). Immagini 240×240 trasparenti in public/img/emoji/NN.webp.
 * I nomi servono ai lettori di schermo e al carrello: descrivono la faccina. */
import type { IdColore } from './vera';
export interface Emoji { n: number; nome: string; colore: IdColore }
const NOMI = ['vampiro', 'matta', 'occhi a stella', 'silenzio', 'nerd', 'diavoletto', 'dorme', 'sudata', 'ipnotizzata', 'bacio', 'fischietta', 'soldi in bocca', 'in ansia', 'sogna', 'denti stretti', 'angelo', 'canticchia', 'occhiolino col cuore', 'sconvolta', 'furbetta', 'piange', 'linguaccia', 'sbalordita', 'ninja arrabbiato', 'accaldata', 'occhiali da sole', 'occhi al cielo', 'disgustata', 'pazzerella', 'maliziosa', 'golosa', 'scettica', 'ride', 'perplessa', 'con la febbre', 'stordita', 'in festa', 'annoiata', 'ride alle lacrime', 'col monocolo', 'occhi dolci', 'testa che esplode', 'occhi a dollaro', 'pirata', 'urla', 'gatto', 'si copre un occhio', 'serena', 'abbraccio', 'ride e suda', 'imbarazzata', 'cowboy', 'sbadiglia', 'compleanno', 'arrossisce', 'alieno', 'diffidente', 'ninja', 'robot', 'zitta zitta', 'stanca', 'coi baffi', 'ha l’acquolina', 'sbircia', 'sottosopra', 'arrabbiata', 'furiosa', 'russa', 'abbraccio grande', 'mostro', 'occhiolino', 'triste'];
const TINTE = 'fucsia giallo lime fucsia azzurro giallo azzurro fucsia giallo lime lime azzurro fucsia giallo azzurro giallo lime fucsia fucsia giallo lime azzurro lime azzurro fucsia azzurro giallo lime fucsia azzurro giallo lime azzurro fucsia giallo lime giallo lime azzurro fucsia giallo lime azzurro fucsia giallo lime fucsia azzurro lime giallo fucsia giallo lime azzurro fucsia giallo lime azzurro azzurro fucsia lime giallo lime azzurro giallo fucsia giallo lime azzurro fucsia azzurro fucsia'.split(' ') as IdColore[];
export const EMOJI: Emoji[] = NOMI.map((nome, i) => ({ n: i + 1, nome, colore: TINTE[i] }));
export const emoji = (n: number) => EMOJI[n - 1];
export const urlEmoji = (n: number) => `/img/emoji/${String(n).padStart(2, '0')}.webp`;
/** La stessa faccina più grande, per l'anteprima della pagina Charm */
export const urlEmojiGrande = (n: number) => urlEmoji(n).replace('.webp', '-g.webp');

/** Un charm fatto da chi compra: un'emoji e una frase sua, anche vuota */
export interface CharmMio { emoji: number; frase: string }
export const MAX_FRASE = 40;
export const pulisciFrase = (s: string) => s.replace(/\s+/g, ' ').trim().slice(0, MAX_FRASE);
export const charmValido = (x: unknown): x is CharmMio => {
  const c = x as CharmMio | null;
  return !!c && typeof c === 'object' && Number.isInteger(c.emoji) && c.emoji >= 1 && c.emoji <= EMOJI.length && typeof c.frase === 'string' && c.frase.length <= MAX_FRASE;
};
export const descriviCharm = (c: CharmMio) => (c.frase ? `«${c.frase}»` : `con la faccina ${emoji(c.emoji).nome}`);
