/**
 * Funzioni condivise dalle pagine di acquisto (carrello, checkout, pagamento).
 * Il negozio è simulato: i dati del checkout restano in sessionStorage e si cancellano alla conferma.
 */
import { CHARM, COLORI, SPEDIZIONE, euro } from '../../data/vera';
import { descriviCharm, urlEmoji } from '../../data/emoji';
import { costoSpedizione, prezzoRiga, subtotale, type RigaCarrello } from '../carrello';

/** Stesso limite di carrello.ts */
export const MAX_QTA = 9;

export type MetodoSpedizione = keyof typeof SPEDIZIONE;

/** I charm che hanno una foto vera (slide 41): gli altri si mostrano come tessera nel colore della faccina */
const CHARM_CON_FOTO = new Set(['charm-1', 'charm-2', 'charm-3']);

/**
 * Nome, sottotitolo e immagine di una riga del carrello (carrello, cassetto, riepilogo dell'ordine).
 * img vuoto = niente foto vera: si usa la tessera nel colore `tinta`. Mai le immagini /img/charm/ con le targhette illeggibili.
 */
export function descriviRiga(r: RigaCarrello): { titolo: string; sotto: string; img: string; tinta?: string } {
  if (r.tipo === 'dispositivo') {
    const c = COLORI.find((x) => x.id === r.colore)!;
    const ch = r.charm ? CHARM.find((x) => x.id === r.charm) : undefined;
    return {
      titolo: `VERA ${c.nome}`,
      sotto: r.mio ? `Dispositivo con charm ${descriviCharm(r.mio)}` : ch ? `Dispositivo con charm «${ch.frase}»` : 'Dispositivo',
      img: `/img/render/${c.id}-front34.webp`,
    };
  }
  if (r.mio) return { titolo: `Charm ${descriviCharm(r.mio)}`, sotto: 'Charm in gomma', img: urlEmoji(r.mio.emoji) };
  const ch = CHARM.find((x) => x.id === r.charm)!;
  return CHARM_CON_FOTO.has(ch.id)
    ? { titolo: `Charm «${ch.frase}»`, sotto: 'Charm in gomma', img: `/img/charm-vere/${ch.id}-opaco.webp` }
    : { titolo: `Charm «${ch.frase}»`, sotto: 'Charm in gomma', img: '', tinta: `var(--${ch.faccina})` };
}

/** Mette in un <img> di riga la foto, oppure (senza foto) lo svuota e lo colora come tessera */
export function riempiMiniatura(img: HTMLImageElement, x: ReturnType<typeof descriviRiga>) {
  if (x.img) { img.src = x.img; img.style.background = ''; }
  else { img.src = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='; /* trasparente: senza src Chrome disegna l'icona di immagine rotta */ img.style.background = x.tinta ?? 'var(--grigio-1)'; }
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
/** Festività nazionali fisse, «mese-giorno» (il 4 ottobre lo è dal 2026) */
const FESTE = new Set(['1-1', '1-6', '4-25', '5-1', '6-2', '8-15', '10-4', '11-1', '12-8', '12-25', '12-26']);
/** Lunedì dell'Angelo: il giorno dopo la Pasqua gregoriana */
function pasquetta(anno: number) {
  const a = anno % 19, b = Math.floor(anno / 100), c = anno % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(anno, Math.floor(n / 31) - 1, (n % 31) + 2);
}
const festivo = (d: Date) => FESTE.has(`${d.getMonth() + 1}-${d.getDate()}`) || pasquetta(d.getFullYear()).toDateString() === d.toDateString();

/** Aggiunge n giorni lavorativi: lunedì-venerdì, senza le festività nazionali */
function aggiungiGiorniLavorativi(da: Date, n: number) {
  const d = new Date(da);
  let aggiunti = 0;
  while (aggiunti < n) {
    d.setDate(d.getDate() + 1);
    const g = d.getDay();
    if (g !== 0 && g !== 6 && !festivo(d)) aggiunti++;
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
      riempiMiniatura(nodo.querySelector('img')!, x);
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
