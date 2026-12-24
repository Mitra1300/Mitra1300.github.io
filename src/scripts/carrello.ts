/**
 * Carrello simulato, salvato nel browser (localStorage) e condiviso tra le pagine.
 * Nessun ordine parte davvero: è il negozio simulato descritto in PRODUCT.md.
 * Chi vuole sapere quando cambia ascolta l'evento `vera:carrello` su window.
 */
import { CHARM, COLORI, PREZZI, SPEDIZIONE, type IdColore } from '../data/vera';
import { charmValido, type CharmMio } from '../data/emoji';

export type RigaCarrello =
  // `mio` è il charm personalizzato (emoji e frase, dal 24/12/2026); `charm` è l'id dei vecchi otto e resta solo per i carrelli già salvati
  | { tipo: 'dispositivo'; colore: IdColore; charm?: string; mio?: CharmMio; qta: number }
  | { tipo: 'charm'; charm?: string; mio?: CharmMio; qta: number };

const CHIAVE = 'vera-carrello-v1';
const MAX_QTA = 9;

function valida(r: unknown): r is RigaCarrello {
  if (!r || typeof r !== 'object') return false;
  const x = r as Record<string, unknown>;
  const qtaOk = Number.isInteger(x.qta) && (x.qta as number) >= 1 && (x.qta as number) <= MAX_QTA;
  if (x.tipo === 'dispositivo') return qtaOk && COLORI.some((c) => c.id === x.colore) && (x.charm === undefined || CHARM.some((c) => c.id === x.charm)) && (x.mio === undefined || charmValido(x.mio));
  if (x.tipo === 'charm') return qtaOk && (x.mio === undefined ? CHARM.some((c) => c.id === x.charm) : charmValido(x.mio));
  return false;
}

export function leggi(): RigaCarrello[] {
  try {
    const dati = JSON.parse(localStorage.getItem(CHIAVE) ?? '[]');
    return Array.isArray(dati) ? dati.filter(valida) : [];
  } catch {
    return [];
  }
}

// l'ultima riga tolta, per «Annulla»: vale finché il carrello non cambia ancora o si cambia pagina
let tolta: { indice: number; riga: RigaCarrello } | null = null;
export const ultimaTolta = () => tolta?.riga ?? null;
/** Rimette la riga al suo posto e ne restituisce l'indice */
export function annullaTogli(): number | null {
  if (!tolta) return null;
  const { riga } = tolta;
  const righe = leggi();
  const indice = Math.min(tolta.indice, righe.length);
  righe.splice(indice, 0, riga);
  tolta = null;
  salva(righe);
  return indice;
}

function salva(righe: RigaCarrello[]) {
  try { localStorage.setItem(CHIAVE, JSON.stringify(righe)); } catch { /* memoria piena o disattivata: il carrello vive solo in questa pagina */ }
  window.dispatchEvent(new CustomEvent('vera:carrello', { detail: righe }));
}

// due righe sono la stessa solo se coincidono anche emoji e frase del charm
const chiave = (r: RigaCarrello) => JSON.stringify([r.tipo, r.tipo === 'dispositivo' ? r.colore : '', r.charm ?? '', r.mio?.emoji ?? 0, r.mio?.frase ?? '']);
const stessa = (a: RigaCarrello, b: RigaCarrello) => chiave(a) === chiave(b);

export function aggiungi(nuova: RigaCarrello) {
  tolta = null;
  const righe = leggi();
  const esistente = righe.find((r) => stessa(r, nuova));
  if (esistente) esistente.qta = Math.min(MAX_QTA, esistente.qta + nuova.qta);
  else righe.push({ ...nuova, qta: Math.min(MAX_QTA, nuova.qta) });
  salva(righe);
}

export function impostaQuantita(indice: number, qta: number) {
  const righe = leggi();
  if (!righe[indice]) return;
  tolta = qta <= 0 ? { indice, riga: righe[indice] } : null;
  if (qta <= 0) righe.splice(indice, 1);
  else righe[indice].qta = Math.min(MAX_QTA, Math.round(qta));
  salva(righe);
}

export function togli(indice: number) { impostaQuantita(indice, 0); }
export function svuota() { tolta = null; salva([]); }

export function prezzoRiga(r: RigaCarrello) {
  const unita = r.tipo === 'dispositivo' ? PREZZI.dispositivo + (r.charm || r.mio ? PREZZI.charm : 0) : PREZZI.charm;
  return unita * r.qta;
}
export function numeroPezzi(righe = leggi()) { return righe.reduce((n, r) => n + r.qta, 0); }
export function subtotale(righe = leggi()) { return righe.reduce((s, r) => s + prezzoRiga(r), 0); }
export function costoSpedizione(metodo: keyof typeof SPEDIZIONE, righe = leggi()) {
  if (!righe.length) return 0;
  return SPEDIZIONE[metodo].prezzo; // la standard è sempre gratuita (prezzo 0), l'express ha il suo prezzo
}
