#!/usr/bin/env bash
# Screenshot di consegna: tutte le pagine della versione di produzione (npx astro preview --port 4322),
# a 1440 e 375 px, pagina intera, in un browser con finestra (senza finestra lo schermo del 3D resta bianco).
# Uso: bash scripts/screenshot-consegna.sh
set -u
BASE=http://localhost:4322
OUT=${OUT:-../consegna/screenshot}
mkdir -p "$OUT/desktop" "$OUT/telefono"
PAGINE="${PAGINE:-/ /negozio /vera-azzurro /vera-fucsia /vera-giallo /vera-lime /charm /configura /come-funziona /chi-siamo /campagna /carrello /checkout /pagamento /aiuto /contatti /privacy /termini /cookie /pagina-inesistente}"
PREPARA='localStorage.setItem("vera-carrello-v1", JSON.stringify([{ tipo: "dispositivo", colore: "fucsia", charm: "charm-3", qta: 1 }, { tipo: "charm", charm: "charm-1", qta: 2 }])); sessionStorage.setItem("vera-checkout-v1", JSON.stringify({ email: "prova@esempio.test", nome: "Prova", cognome: "Utente", via: "Via Roma 12", cap: "20121", citta: "Milano", provincia: "MI", spedizione: "standard" })); "ok"'
EAGER='(async () => {
  // 1. si scorre tutta la pagina, come una persona, perché partano immagini pigre e animazioni allo scorrimento
  for (let y = 0; y < document.body.scrollHeight; y += Math.round(innerHeight * 0.6)) { scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); }
  // 2. le immagini ancora ferme si riavviano (loading eager e src riassegnato) e si aspetta che siano decodificate
  const ferme = [...document.images].filter(i => i.getAttribute("src") && !(i.complete && i.naturalWidth));
  ferme.forEach(i => { const s = i.src; i.loading = "eager"; i.removeAttribute("src"); i.src = s; });
  const attesa = (i) => Promise.race([i.decode().catch(() => {}), new Promise(r => setTimeout(r, 8000))]);
  await Promise.all([...document.images].filter(i => i.getAttribute("src")).map(attesa));
  // 3. le file orizzontali tornano all inizio, la pagina in cima; si lascia il tempo alle entrate
  document.querySelectorAll(".fila").forEach(f => f.scrollLeft = 0);
  scrollTo(0, 0); await new Promise(r => setTimeout(r, 2500));
  return JSON.stringify({ ferme: ferme.length, nonCaricate: [...document.images].filter(i => i.getAttribute("src") && !i.naturalWidth).length });
})()'
STATICO='(() => { for (const e of document.querySelectorAll("body *")) { const p = getComputedStyle(e).position; if (p === "sticky" || p === "fixed") e.style.setProperty("position", "relative", "important"); } return document.documentElement.scrollHeight + "," + Math.floor(innerHeight * 0.9) + "," + innerWidth; })()'
for FORMATO in desktop telefono; do
  S="consegna-$FORMATO-$(date +%s)" # nome sempre nuovo: una sessione riusata può mostrare pagine vecchie dalla cache
  agent-browser --headed --session "$S" open "$BASE/" >/dev/null 2>&1
  if [ "$FORMATO" = desktop ]; then agent-browser --session "$S" set viewport 1440 900 >/dev/null; SCALA=1; else agent-browser --session "$S" set viewport 375 812 2 >/dev/null; SCALA=2; fi
  agent-browser --session "$S" eval "$PREPARA" >/dev/null
  n=0
  for P in $PAGINE; do
    n=$((n+1))
    agent-browser --session "$S" open "$BASE$P" >/dev/null
    agent-browser --session "$S" wait 3000 >/dev/null
    ESITO=$(agent-browser --session "$S" eval "$EAGER" 2>&1 | tail -1)
    NOME=$(printf "%02d-%s" "$n" "$(echo "${P#/}" | sed 's/^$/home/')")
    # cattura a pezzi: la cattura a pagina intera (--full) non disegna le immagini fuori dalla finestra.
    # Elementi fermi (sticky/fixed) resi normali, altrimenti si ripeterebbero in ogni pezzo; poi si scorre e si cuce.
    MISURE=$(agent-browser --session "$S" eval "$STATICO" 2>&1 | tail -1 | tr -d '"')
    IFS=, read -r ALTEZZA PASSO LARGHEZZA <<< "$MISURE"
    PEZZI=$(mktemp -d)
    Y=0
    while [ "$Y" -lt "$ALTEZZA" ]; do
      REALE=$(agent-browser --session "$S" eval "scrollTo(0, $Y); new Promise(r => setTimeout(() => r(String(Math.round(scrollY))), 450))" 2>&1 | tail -1 | tr -d '"')
      agent-browser --session "$S" screenshot "$PEZZI/pezzo-$REALE.png" >/dev/null 2>&1
      Y=$((Y + PASSO))
    done
    node scripts/cuci-schermate.mjs "$PEZZI" "$OUT/$FORMATO/$NOME.png" "$ALTEZZA" "$LARGHEZZA" >/dev/null
    rm -rf "$PEZZI"
    echo "$FORMATO $NOME $ESITO"
  done
  agent-browser --session "$S" close >/dev/null 2>&1
done
