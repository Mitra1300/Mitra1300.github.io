#!/usr/bin/env bash
# Screenshot di consegna: tutte le pagine della versione di produzione (npx astro preview --port 4322),
# a 1440 e 375 px, pagina intera, in un browser con finestra (senza finestra lo schermo del 3D resta bianco).
# Uso: bash scripts/screenshot-consegna.sh
set -u
BASE=http://localhost:4322
OUT=../consegna/screenshot
mkdir -p "$OUT/desktop" "$OUT/telefono"
PAGINE="/ /negozio /vera-azzurro /vera-fucsia /vera-giallo /vera-lime /charm /configura /come-funziona /chi-siamo /campagna /carrello /checkout /pagamento /aiuto /contatti /privacy /termini /cookie /pagina-inesistente"
PREPARA='localStorage.setItem("vera-carrello-v1", JSON.stringify([{ tipo: "dispositivo", colore: "fucsia", charm: "charm-3", qta: 1 }, { tipo: "charm", charm: "charm-1", qta: 2 }])); sessionStorage.setItem("vera-checkout-v1", JSON.stringify({ email: "prova@esempio.test", nome: "Prova", cognome: "Utente", via: "Via Roma 12", cap: "20121", citta: "Milano", provincia: "MI", spedizione: "standard" })); "ok"'
EAGER='(async () => { document.querySelectorAll("img[loading=lazy]").forEach(i => i.loading = "eager"); await Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); }))); return "ok"; })()'
for FORMATO in desktop telefono; do
  S="consegna-$FORMATO-$(date +%s)" # nome sempre nuovo: una sessione riusata può mostrare pagine vecchie dalla cache
  agent-browser --headed --session "$S" open "$BASE/" >/dev/null 2>&1
  if [ "$FORMATO" = desktop ]; then agent-browser --session "$S" set viewport 1440 900 >/dev/null; else agent-browser --session "$S" set viewport 375 812 2 >/dev/null; fi
  agent-browser --session "$S" eval "$PREPARA" >/dev/null
  n=0
  for P in $PAGINE; do
    n=$((n+1))
    agent-browser --session "$S" open "$BASE$P" >/dev/null
    agent-browser --session "$S" wait 2500 >/dev/null
    agent-browser --session "$S" eval "$EAGER" >/dev/null
    agent-browser --session "$S" wait 1500 >/dev/null
    NOME=$(printf "%02d-%s" "$n" "$(echo "${P#/}" | sed 's/^$/home/')")
    agent-browser --session "$S" screenshot --full "$OUT/$FORMATO/$NOME.png" >/dev/null 2>&1
    echo "$FORMATO $NOME"
  done
  agent-browser --session "$S" close >/dev/null 2>&1
done
