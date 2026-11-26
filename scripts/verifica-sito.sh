#!/usr/bin/env bash
# Verifica della Fase 6: tutte le pagine, a 1440 e 375 px, con movimento attivo e ridotto (agent-browser, Chromium).
# Per ogni pagina: sbordamento orizzontale, numero di h1, immagini rotte o ferme in attesa sullo schermo, sottolineature fuori da .link,
# obiettivi sotto 24 px, animazioni infinite ancora in corso (col movimento ridotto devono essere 0), errori della pagina.
# Con il movimento attivo salva anche gli screenshot interi in ../consegna/screenshot/<desktop|telefono>/.
# Uso (con il sito acceso su localhost:4321): bash scripts/verifica-sito.sh
set -u
BASE=http://localhost:4321
OUT=../consegna/screenshot
mkdir -p "$OUT/desktop" "$OUT/telefono"
PAGINE="/ /negozio /vera-azzurro /vera-fucsia /vera-giallo /vera-lime /charm /configura /come-funziona /chi-siamo /campagna /carrello /checkout /pagamento /aiuto /contatti /privacy /termini /cookie /pagina-inesistente"

CONTROLLO='(() => {
  const d = document.documentElement;
  const inf = document.getAnimations().filter(a => a.playState === "running" && a.effect && a.effect.getTiming().iterations === Infinity);
  return JSON.stringify({
    sborda: d.scrollWidth > d.clientWidth + 1,
    h1: document.querySelectorAll("h1").length,
    rotte: [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.src).length,
    inAttesa: [...document.images].filter(i => { const r = i.getBoundingClientRect(); return i.getAttribute("src") && !i.complete && r.width > 0 && r.top < innerHeight && r.bottom > 0; }).length, // sullo schermo ma mai caricate (es. loading=lazy clonate da un template)
    sottolineati: [...document.querySelectorAll("a,button,h1,h2,h3,summary,legend")].filter(e => getComputedStyle(e).textDecorationLine.includes("underline") && !e.classList.contains("link")).length,
    piccoli: [...document.querySelectorAll("main button, main summary, main a.pulsante, main .pulsante-icona")].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height < 24; }).length,
    animazioniInfinite: inf.length
  });
})()'

# carrello e dati di prova, perché checkout e pagamento non rimandino al negozio
PREPARA='(async () => {
  const m = await import("/src/data/vera.ts");
  localStorage.setItem("vera-carrello-v1", JSON.stringify([{ tipo: "dispositivo", colore: "fucsia", charm: m.CHARM[2].id, qta: 1 }, { tipo: "charm", charm: m.CHARM[0].id, qta: 2 }]));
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
