#!/usr/bin/env bash
# Verifica della Fase 6: tutte le pagine, a 1440 e 375 px, con movimento attivo e ridotto (agent-browser, Chromium).
# Per ogni pagina: sbordamento orizzontale, numero di h1, immagini rotte o ferme in attesa sullo schermo, sottolineature fuori da .link,
# obiettivi sotto 44 px, immagini mai caricate dopo aver scorso tutta la pagina, animazioni infinite ancora in corso (col movimento ridotto devono essere 0), errori della pagina.
# Con il movimento attivo salva anche gli screenshot interi in ../consegna/screenshot/<desktop|telefono>/.
# Uso (con il sito acceso su localhost:4321): bash scripts/verifica-sito.sh
set -u
BASE=http://localhost:4321
OUT=${OUT:-../consegna/screenshot}
mkdir -p "$OUT/desktop" "$OUT/telefono"
PAGINE="/ /negozio /vera-azzurro /vera-fucsia /vera-giallo /vera-lime /charm /configura /come-funziona /chi-siamo /carrello /checkout /pagamento /aiuto /contatti /privacy /termini /cookie /accedi /account /pagina-inesistente"

CONTROLLO='(async () => {
  // si scorre tutta la pagina come farebbe una persona: le immagini pigre devono partire tutte
  for (let y = 0; y < document.body.scrollHeight; y += Math.round(innerHeight * 0.6)) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
  await new Promise(r => setTimeout(r, 1500)); scrollTo(0, 0);
  const d = document.documentElement;
  const inf = document.getAnimations().filter(a => a.playState === "running" && a.effect && a.effect.getTiming().iterations === Infinity && !(a.effect.target && a.effect.target.closest && a.effect.target.closest("[data-giro]")));
  // escluso il giro dei ritratti della home: gira anche col movimento ridotto per scelta di Jacopo (29/11/2026)
  const visibile = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden"; };
  return JSON.stringify({
    sborda: d.scrollWidth > d.clientWidth + 1,
    h1: document.querySelectorAll("h1").length,
    rotte: [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.getAttribute("src")).length,
    // escluse: immagini fuori a destra/sinistra in una fila che scorre (partono quando la fila scorre) e dentro <details> chiuse
    maiCaricate: [...document.images].filter(i => { const r = i.getBoundingClientRect(); return i.getAttribute("src") && !i.complete && visibile(i) && r.right > 0 && r.left < innerWidth && !i.closest("details:not([open])"); }).map(i => i.getAttribute("src").split("/").pop()),
    sottolineati: [...document.querySelectorAll("a,button,h1,h2,h3,summary,legend")].filter(e => getComputedStyle(e).textDecorationLine.includes("underline") && !e.classList.contains("link")).length,
    // regola del progetto: obiettivi di almeno 44 px (i link dentro il testo corrente, .link, sono esclusi)
    sotto44: [...document.querySelectorAll("button, summary, a.pulsante, .pulsante-icona, .testata a, .passi a, .scheda-colore")].filter(e => visibile(e) && e.getBoundingClientRect().height < 43.5).map(e => (e.getAttribute("aria-label") || e.textContent).trim().slice(0, 24)),
    animazioniInfinite: inf.length
  });
})()'

# carrello e dati di prova, perché checkout e pagamento non rimandino al negozio
PREPARA='(async () => {
  const m = await import("/src/data/vera.ts");
  localStorage.setItem("vera-carrello-v1", JSON.stringify([{ tipo: "dispositivo", colore: "fucsia", charm: m.CHARM[2].id, qta: 1 }, { tipo: "charm", charm: m.CHARM[0].id, qta: 2 }, { tipo: "charm", charm: m.CHARM[4].id, qta: 1 }]));
  sessionStorage.setItem("vera-checkout-v1", JSON.stringify({ email: "prova@esempio.test", nome: "Prova", cognome: "Utente", via: "Via Roma 12", cap: "20121", citta: "Milano", provincia: "MI", spedizione: "standard" }));
  return "pronto";
})()'

for MODO in normale ridotto; do
  for FORMATO in desktop telefono; do
    S="vera-$MODO-$FORMATO"
    agent-browser --session "$S" open "$BASE/" >/dev/null
    if [ "$FORMATO" = desktop ]; then agent-browser --session "$S" set viewport 1440 900 >/dev/null; else agent-browser --session "$S" set viewport 375 812 >/dev/null; fi
    [ "$MODO" = ridotto ] && agent-browser --session "$S" set media light reduced-motion >/dev/null
    agent-browser --session "$S" eval "$PREPARA" >/dev/null
    n=0
    for P in $PAGINE; do
      n=$((n+1))
      agent-browser --session "$S" errors --clear >/dev/null 2>&1
      agent-browser --session "$S" open "$BASE$P" >/dev/null
      agent-browser --session "$S" wait 2500 >/dev/null
      R=$(agent-browser --session "$S" eval "$CONTROLLO" 2>&1 | tail -1)
      E=$(agent-browser --session "$S" errors 2>&1 | grep -ciE "error|uncaught" || true)
      echo "$MODO $FORMATO $P $R errori:$E"
      if [ "$MODO" = normale ]; then
        NOME=$(printf "%02d-%s" "$n" "$(echo "${P#/}" | sed 's/^$/home/')")
        agent-browser --session "$S" screenshot --full "$OUT/$FORMATO/$NOME.png" >/dev/null 2>&1
      fi
    done
    agent-browser --session "$S" close >/dev/null 2>&1
  done
done
