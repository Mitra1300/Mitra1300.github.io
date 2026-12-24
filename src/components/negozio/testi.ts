/**
 * Descrizioni brevi del negozio. 24/12/2026: solo etichette descrittive e vere (i quattro gusci sono traslucidi),
 * niente frasi a effetto: quelle del marchio stanno in VERA_libreria/06_testi/testi.md.
 */
import type { IdColore } from '../../data/vera';

export const FRASE_COLORE: Record<IdColore, string> = {
  azzurro: 'Guscio azzurro traslucido.',
  fucsia: 'Guscio fucsia traslucido.',
  giallo: 'Guscio giallo traslucido.',
  lime: 'Guscio lime traslucido.',
};

/** Le quattro viste dei render, con la descrizione per l’alt */
export const VISTE = [
  { id: 'front34', nome: 'di tre quarti' },
  { id: 'front', nome: 'di fronte' },
  { id: 'back34', nome: 'di tre quarti dal retro' },
  { id: 'side', nome: 'di fianco' },
] as const;
