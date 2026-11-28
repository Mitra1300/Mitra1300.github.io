/**
 * Dati condivisi del sito VERA: colori, prezzi, charm, campagne.
 * Fonti: palette della presentazione Figma (slide 32), testi in VERA_libreria/06_testi/testi.md,
 * coppie di colori dei charm dalla slide 41 e dal prototipo React (recuperate, LEZIONI.md).
 */

// prezzi decisi da Jacopo il 28/11/2026: VERA 149,99 €, charm 20 € l'uno.
// Con VERA sopra i 120 € la vecchia soglia rendeva la standard sempre gratuita: ora lo è e basta.
export const PREZZI = { dispositivo: 149.99, charm: 20 } as const;
export const SPEDIZIONE = {
  standard: { id: 'standard', nome: 'Standard', giorni: [3, 5] as const, prezzo: 0 },
  express: { id: 'express', nome: 'Express', giorni: [1, 2] as const, prezzo: 9.9 },
} as const;
export const RESO_GIORNI = 30;

export const PAYOFF = 'Non per dire, ma per davvero';

export type IdColore = 'azzurro' | 'fucsia' | 'giallo' | 'lime';
export interface Colore { id: IdColore; nome: string; hex: string }
export const COLORI: Colore[] = [
  { id: 'azzurro', nome: 'Azzurro', hex: '#009ADE' },
  { id: 'fucsia', nome: 'Fucsia', hex: '#F82DBB' },
  { id: 'giallo', nome: 'Giallo', hex: '#FFEE00' },
  { id: 'lime', nome: 'Lime', hex: '#9AF51B' },
];
export const colore = (id: IdColore) => COLORI.find((c) => c.id === id)!;

/** Colori delle targhette dei charm: i quattro del brand più il nero */
type TintaCharm = IdColore | 'nero';
export interface Charm {
  id: string;
  frase: string;
  /** colore della targhetta con il logo «vera» */
  targhetta: TintaCharm;
  /** colore della targhetta con la frase */
  fraseColore: TintaCharm;
  /** colore della faccina */
  faccina: IdColore;
  umore: 'nervoso' | 'occhiolino' | 'scettico' | 'stordito' | 'felice' | 'linguaccia' | 'sognante';
}
export const CHARM: Charm[] = [
  // i primi tre sono quelli fotografati nella slide 41 della presentazione
  { id: 'charm-1', frase: 'La voce finge, il corpo confessa', targhetta: 'giallo', fraseColore: 'azzurro', faccina: 'fucsia', umore: 'nervoso' },
  { id: 'charm-2', frase: 'Chiudi gli occhi e ascolta', targhetta: 'azzurro', fraseColore: 'fucsia', faccina: 'giallo', umore: 'occhiolino' },
  { id: 'charm-3', frase: 'Scegli di essere chi sei', targhetta: 'fucsia', fraseColore: 'giallo', faccina: 'azzurro', umore: 'scettico' },
  // gli altri cinque vengono dal sito originale e dal prototipo
  { id: 'charm-4', frase: 'Chissà cosa succede dopo', targhetta: 'lime', fraseColore: 'fucsia', faccina: 'lime', umore: 'stordito' },
  { id: 'charm-5', frase: 'Un passo alla volta', targhetta: 'nero', fraseColore: 'azzurro', faccina: 'giallo', umore: 'occhiolino' },
  { id: 'charm-6', frase: 'Trova la tua strada', targhetta: 'fucsia', fraseColore: 'giallo', faccina: 'azzurro', umore: 'sognante' },
  { id: 'charm-7', frase: 'Respira e vai avanti', targhetta: 'giallo', fraseColore: 'lime', faccina: 'fucsia', umore: 'felice' },
  { id: 'charm-8', frase: 'Meno tutto a posto, più vera', targhetta: 'nero', fraseColore: 'azzurro', faccina: 'lime', umore: 'linguaccia' },
];

/** Campagna di lancio nei luoghi di attesa (i dati non hanno fonte: vanno presentati come provocazione) */
export const CAMPAGNA_LANCIO = [
  { frase: 'Non ho niente, davvero.', dato: 'Nel 70% delle discussioni di coppia, questa frase precede l’inizio del vero litigio entro meno di 10 minuti.' },
  { frase: 'Tutto bene, grazie!', dato: 'L’82% delle persone risponde di stare bene anche quando è stressato, pur di evitare spiegazioni.' },
  { frase: 'Cinque minuti e arrivo!', dato: 'Fino al 10% dei messaggi contiene una bugia del tipo «sto arrivando» o «devo andare».' },
  { frase: 'Lunedì inizio sul serio!', dato: 'L’80% dei buoni propositi viene abbandonato entro la seconda settimana.' },
];

/** Campagna «Spoiler» */
export const SPOILER = [
  { frase: 'Tranquillo, stasera non usciamo', spoiler: 'erano già fuori.', poster: 'poster-193' },
  { frase: 'Giuro che sto arrivando', spoiler: 'era ancora in doccia.', poster: 'poster-651' },
  { frase: 'Ma sì, mi fido di te', spoiler: 'non si fidava.', poster: 'poster-649' },
  { frase: 'Tranquillo, non me la sono presa', spoiler: 'se l’era presa.', poster: 'poster-650' },
  { frase: 'Tranquillo, non lo dico a nessuno', spoiler: 'l’ha detto a tutti.', poster: 'poster-192' },
];

/** Formato euro italiano: 149,99 € */
export const euro = (n: number) => n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
