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

