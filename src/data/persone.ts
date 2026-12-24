/** I dodici ritratti della copertina dell'ultima presentazione: tre persone per ogni colore di VERA. */
import type { IdColore } from './vera';
import type { NomeFoto } from './foto';
export interface Persona { foto: NomeFoto; colore: IdColore; alt: string }
export const PERSONE: Persona[] = [
  { foto: 'barba-azzurro', colore: 'azzurro', alt: 'Ragazzo con la barba e le cuffie al collo che tiene una VERA azzurra all’orecchio' },
  { foto: 'ricci-fucsia', colore: 'fucsia', alt: 'Ragazza con i ricci biondi e uno stuzzicadenti in bocca che guarda di lato la sua VERA fucsia' },
  { foto: 'codini-giallo', colore: 'giallo', alt: 'Ragazza con i codini che fa una bolla di gomma e mostra una VERA gialla' },
  { foto: 'ciuffo-lime', colore: 'lime', alt: 'Ragazzo con il ciuffo e la camicia verde che guarda di lato, con una VERA lime in mano' },
  { foto: 'piume-azzurro', colore: 'azzurro', alt: 'Ragazza con i capelli corti e il collo di piume nere che stringe una VERA azzurra con due mani' },
  { foto: 'stupore-fucsia', colore: 'fucsia', alt: 'Ragazza con i capelli raccolti e gli orecchini a cerchio, a bocca aperta, con una VERA fucsia in mano' },
  { foto: 'nero-giallo', colore: 'giallo', alt: 'Ragazza con i capelli neri mossi dal vento e una VERA gialla davanti al mento' },
  { foto: 'afro-lime', colore: 'lime', alt: 'Ragazza con i capelli ricci che ride con una VERA lime in mano' },
  { foto: 'rasato-azzurro', colore: 'azzurro', alt: 'Ragazzo con i capelli rasati e colorati che sorride con una VERA azzurra all’orecchio' },
  { foto: 'braccio-fucsia', colore: 'fucsia', alt: 'Ragazza con un braccio alzato dietro la testa e una VERA fucsia in mano' },
  { foto: 'cappello-giallo', colore: 'giallo', alt: 'Ragazzo con il cappellino al contrario e la polo bianca e blu, imbronciato, con una VERA gialla in mano' },
  { foto: 'maglia-lime', colore: 'lime', alt: 'Ragazza con gli auricolari che alza gli occhi con una VERA lime all’orecchio' },
];
