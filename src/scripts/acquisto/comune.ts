/**
 * Funzioni condivise dalle pagine di acquisto (carrello, checkout, pagamento).
 * Il negozio è simulato: i dati del checkout restano in sessionStorage e si cancellano alla conferma.
 */
import { CHARM, COLORI, SPEDIZIONE, euro } from '../../data/vera';
import { costoSpedizione, prezzoRiga, subtotale, type RigaCarrello } from '../carrello';

/** Stesso limite di carrello.ts */
export const MAX_QTA = 9;

export type MetodoSpedizione = keyof typeof SPEDIZIONE;

/** Nome, sottotitolo e immagine di una riga del carrello */
export function descriviRiga(r: RigaCarrello) {
  if (r.tipo === 'dispositivo') {
    const c = COLORI.find((x) => x.id === r.colore)!;
    const ch = r.charm ? CHARM.find((x) => x.id === r.charm) : undefined;
    return {
      titolo: `VERA ${c.nome}`,
      sotto: ch ? `Dispositivo con charm «${ch.frase}»` : 'Dispositivo',
      img: `/img/render/${c.id}-front34.webp`,
    };
  }
  const ch = CHARM.find((x) => x.id === r.charm)!;
  return { titolo: `Charm «${ch.frase}»`, sotto: 'Charm in gomma', img: `/img/charm/${ch.id}.webp` };
}

// ---------- dati del checkout ----------
export interface DatiCheckout {
  email: string;
  nome: string;
  cognome: string;
  via: string;
  cap: string;
  citta: string;
  provincia: string;
  spedizione: MetodoSpedizione;
}
const CHIAVE_CHECKOUT = 'vera-checkout-v1';

export function leggiCheckout(): DatiCheckout | null {
  try {
    const d = JSON.parse(sessionStorage.getItem(CHIAVE_CHECKOUT) ?? 'null');
    if (!d || typeof d !== 'object') return null;
    const campi: (keyof DatiCheckout)[] = ['email', 'nome', 'cognome', 'via', 'cap', 'citta', 'provincia', 'spedizione'];
    if (!campi.every((k) => typeof d[k] === 'string')) return null;
    if (!(d.spedizione in SPEDIZIONE)) return null;
    return d as DatiCheckout;
  } catch {
    return null;
  }
}
export function salvaCheckout(d: DatiCheckout) {
  try { sessionStorage.setItem(CHIAVE_CHECKOUT, JSON.stringify(d)); } catch { /* memoria disattivata: si perde al cambio pagina */ }
}
export function cancellaCheckout() {
  try { sessionStorage.removeItem(CHIAVE_CHECKOUT); } catch { /* niente da cancellare */ }
}

// ---------- consegna stimata in giorni lavorativi ----------
/** Aggiunge n giorni lavorativi (lunedì-venerdì; le festività non sono considerate) */
function aggiungiGiorniLavorativi(da: Date, n: number) {
  const d = new Date(da);
  let aggiunti = 0;
  while (aggiunti < n) {
    d.setDate(d.getDate() + 1);
    const g = d.getDay();
    if (g !== 0 && g !== 6) aggiunti++;
  }
  return d;
}
const formatoData = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });

/** Es. «tra giovedì 3 dicembre e lunedì 7 dicembre» */
export function consegnaStimata(metodo: MetodoSpedizione, da = new Date()) {
  const [min, max] = SPEDIZIONE[metodo].giorni;
  const a = formatoData.format(aggiungiGiorniLavorativi(da, min));
  const b = formatoData.format(aggiungiGiorniLavorativi(da, max));
  return `tra ${a} e ${b}`;
}

// ---------- riepilogo dell'ordine (componente Riepilogo.astro) ----------
/** Riempie un riepilogo con le righe date: le righe si passano esplicitamente, così la conferma usa una copia */
export function disegnaRiepilogo(radice: HTMLElement, righe: RigaCarrello[], metodo: MetodoSpedizione) {
  const lista = radice.querySelector<HTMLElement>('[data-riepilogo-righe]');
  const modello = radice.querySelector<HTMLTemplateElement>('[data-riepilogo-modello]');
  if (!lista || !modello) return;
  lista.replaceChildren(
    ...righe.map((r) => {
      const x = descriviRiga(r);
      const nodo = modello.content.firstElementChild!.cloneNode(true) as HTMLElement;
      const img = nodo.querySelector('img')!;
      img.src = x.img;
      nodo.querySelector('[data-r-titolo]')!.textContent = x.titolo;
      nodo.querySelector('[data-r-sotto]')!.textContent = `${x.sotto} · quantità ${r.qta}`;
      nodo.querySelector('[data-r-prezzo]')!.textContent = euro(prezzoRiga(r));
      return nodo;
    }),
  );
  const s = subtotale(righe);
  const sped = costoSpedizione(metodo, righe);
  radice.querySelector('[data-riepilogo-subtotale]')!.textContent = euro(s);
  radice.querySelector('[data-riepilogo-metodo]')!.textContent = `Spedizione ${SPEDIZIONE[metodo].nome.toLowerCase()}`;
  radice.querySelector('[data-riepilogo-spedizione]')!.textContent = sped === 0 ? 'Gratuita' : euro(sped);
  radice.querySelector('[data-riepilogo-totale]')!.textContent = euro(s + sped);
}
