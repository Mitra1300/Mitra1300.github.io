/**
 * Charm personalizzato: lettura, scrittura e bozza della scelta fatta con SceltaCharm.astro.
 * La bozza sta in sessionStorage, così la frase passa da una pagina all'altra senza finire nell'indirizzo.
 * SceltaCharm emette l'evento «charm:cambia» (risale) a ogni modifica.
 */
import { charmValido, pulisciFrase, type CharmMio } from '../data/emoji';

const CHIAVE = 'vera-charm-bozza';

/** La scelta attuale, o null se è «Senza charm» */
export function leggiCharm(radice: ParentNode): CharmMio | null {
  const n = Number(radice.querySelector<HTMLInputElement>('[data-charm-emoji]:checked')?.value || 0);
  if (!n) return null;
  return { emoji: n, frase: pulisciFrase(radice.querySelector<HTMLInputElement>('[data-charm-frase]')?.value ?? '') };
}
export function impostaCharm(radice: ParentNode, c: CharmMio | null) {
  const r = radice.querySelector<HTMLInputElement>(`[data-charm-emoji][value="${c?.emoji ?? ''}"]`);
  if (!r) return;
  r.checked = true;
  const campo = radice.querySelector<HTMLInputElement>('[data-charm-frase]');
  if (campo && c) campo.value = c.frase;
  r.dispatchEvent(new Event('change', { bubbles: true }));
}
export function salvaBozza(c: CharmMio | null) {
  try { if (c) sessionStorage.setItem(CHIAVE, JSON.stringify(c)); else sessionStorage.removeItem(CHIAVE); } catch { /* memoria disattivata */ }
}
export function leggiBozza(): CharmMio | null {
  try { const c = JSON.parse(sessionStorage.getItem(CHIAVE) ?? 'null'); return charmValido(c) ? c : null; } catch { return null; }
}
