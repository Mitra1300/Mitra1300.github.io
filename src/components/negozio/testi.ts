/**
 * Testi brevi del negozio scritti per il sito (non vengono da VERA_libreria/06_testi/testi.md).
 * Dicono solo ciò che è vero del progetto: i quattro colori sono traslucidi.
 */
import type { IdColore } from '../../data/vera';

export const FRASE_COLORE: Record<IdColore, string> = {
  azzurro: 'Azzurro traslucido: dentro si vede tutto, come dovrebbe essere.',
  fucsia: 'Fucsia traslucido, per chi non passa inosservato e non ci prova nemmeno.',
  giallo: 'Giallo traslucido, il più facile da ritrovare in fondo alla borsa.',
  lime: 'Lime acido e traslucido, come una caramella tenuta controluce.',
};

/** Le quattro viste dei render, con la descrizione per l’alt */
export const VISTE = [
  { id: 'front34', nome: 'di tre quarti' },
  { id: 'front', nome: 'di fronte' },
  { id: 'back34', nome: 'di tre quarti dal retro' },
  { id: 'side', nome: 'di fianco' },
] as const;

/**
 * Viste per la fila delle schede prodotto: senza il tre quarti, che è già la foto di riserva del modello 3D
 * nel primo schermo (immagine diversa per sezione, nessuna foto ripetuta).
 */
export const VISTE_FILA = VISTE.filter((v) => v.id !== 'front34');

/**
 * Larghezza del nome del colore, in minuscolo, in CashMarket Bold Rounded con spaziatura -0,04 em,
 * misurata in em dalle metriche del file del carattere (public/fonts/CashMarket-BoldRounded.ttf).
 * Serve alla parola gigante della fascia: font-size = larghezza del contenitore / em, così riempie senza sbordare.
 */
export const LARGHEZZA_NOME: Record<IdColore, number> = {
  azzurro: 3.35,
  fucsia: 2.605,
  giallo: 2.342,
  lime: 1.851,
};
