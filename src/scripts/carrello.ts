/**
 * Carrello simulato, salvato nel browser (localStorage) e condiviso tra le pagine.
 * Nessun ordine parte davvero: è il negozio simulato descritto in PRODUCT.md.
 * Chi vuole sapere quando cambia ascolta l'evento `vera:carrello` su window.
 */
import { CHARM, COLORI, PREZZI, SPEDIZIONE, type IdColore } from '../data/vera';

export type RigaCarrello =
  | { tipo: 'dispositivo'; colore: IdColore; charm?: string; qta: number }
  | { tipo: 'charm'; charm: string; qta: number };

const CHIAVE = 'vera-carrello-v1';
const MAX_QTA = 9;

function valida(r: unknown): r is RigaCarrello {
  if (!r || typeof r !== 'object') return false;
  const x = r as Record<string, unknown>;
  const qtaOk = Number.isInteger(x.qta) && (x.qta as number) >= 1 && (x.qta as number) <= MAX_QTA;
  if (x.tipo === 'dispositivo') return qtaOk && COLORI.some((c) => c.id === x.colore) && (x.charm === undefined || CHARM.some((c) => c.id === x.charm));
  if (x.tipo === 'charm') return qtaOk && CHARM.some((c) => c.id === x.charm);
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

function salva(righe: RigaCarrello[]) {
  try { localStorage.setItem(CHIAVE, JSON.stringify(righe)); } catch { /* memoria piena o disattivata: il carrello vive solo in questa pagina */ }
  window.dispatchEvent(new CustomEvent('vera:carrello', { detail: righe }));
}

const stessa = (a: RigaCarrello, b: RigaCarrello) =>
  a.tipo === b.tipo && (a.tipo === 'dispositivo' && b.tipo === 'dispositivo' ? a.colore === b.colore && a.charm === b.charm : a.tipo === 'charm' && b.tipo === 'charm' && a.charm === b.charm);

export function aggiungi(nuova: RigaCarrello) {
  const righe = leggi();
  const esistente = righe.find((r) => stessa(r, nuova));
  if (esistente) esistente.qta = Math.min(MAX_QTA, esistente.qta + nuova.qta);
  else righe.push({ ...nuova, qta: Math.min(MAX_QTA, nuova.qta) });
  salva(righe);
}

export function impostaQuantita(indice: number, qta: number) {
  const righe = leggi();
  if (!righe[indice]) return;
  if (qta <= 0) righe.splice(indice, 1);
  else righe[indice].qta = Math.min(MAX_QTA, Math.round(qta));
  salva(righe);
}

export function togli(indice: number) { impostaQuantita(indice, 0); }
export function svuota() { salva([]); }

export function prezzoRiga(r: RigaCarrello) {
  const unita = r.tipo === 'dispositivo' ? PREZZI.dispositivo + (r.charm ? PREZZI.charm : 0) : PREZZI.charm;
  return unita * r.qta;
}
export function numeroPezzi(righe = leggi()) { return righe.reduce((n, r) => n + r.qta, 0); }
export function subtotale(righe = leggi()) { return righe.reduce((s, r) => s + prezzoRiga(r), 0); }
export function costoSpedizione(metodo: keyof typeof SPEDIZIONE, righe = leggi()) {
  if (!righe.length) return 0;
  return metodo === 'standard' && subtotale(righe) >= PREZZI.spedizioneGratisDa ? 0 : SPEDIZIONE[metodo].prezzo;
}
