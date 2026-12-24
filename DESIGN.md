---
name: VERA
description: Sito del dispositivo speculativo VERA. «Non per dire, ma per davvero».
colors:
  nero: "#000000"
  bianco: "#FFFFFF"
  fucsia: "#F82DBB"
  lime: "#9AF51B"
  giallo: "#FFEE00"
  azzurro: "#009ADE"
  grigio-1: "#F2F2F2"
  grigio-2: "#E3E3E3"
  voce: "#555555"
  errore: "#B3006B"
typography:
  display:
    fontFamily: "CashMarket, Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "min(100cqi / (lettere x 0.64), 8rem, 13svh)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "CashMarket, Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline-sezione:
    fontFamily: "CashMarket, Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "CashMarket, Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.625rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  pensiero:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 300
    lineHeight: 1.55
  label:
    fontFamily: "Geist, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1
rounded:
  fascia: "0px"
  campo: "12px"
  r: "12px"
  pulsante: "12px"
spacing:
  unita: "8px"
  griglia: "24px"
  margine: "clamp(20px, 4vw, 64px)"
  larghezza: "1600px"
  sezione: "clamp(64px, 9vw, 128px)"
  testata: "76px"
  testata-reale: "76px (misurata da Testata.astro)"
components:
  pulsante:
    backgroundColor: "{colors.nero}"
    textColor: "{colors.bianco}"
    typography: "{typography.label}"
    rounded: "{rounded.pulsante}"
    padding: "0 24px"
    height: "52px"
  pulsante-hover:
    backgroundColor: "#262626"
  pulsante-premuto:
    backgroundColor: "#3A3A3A"
  pulsante-secondario:
    backgroundColor: "transparent"
    textColor: "{colors.nero}"
    rounded: "{rounded.pulsante}"
    padding: "0 22px"
    height: "52px"
  pulsante-icona:
    backgroundColor: "transparent"
    textColor: "{colors.nero}"
    rounded: "{rounded.pulsante}"
    padding: "0 12px"
    size: "44px"
  scheda-colore:
    backgroundColor: "transparent"
    textColor: "{colors.nero}"
    typography: "{typography.title}"
    rounded: "{rounded.pulsante}"
    padding: "0 22px"
    height: "52px"
  scheda-colore-attiva:
    backgroundColor: "{colors.nero}"
  campione:
    rounded: "{rounded.pulsante}"
    size: "44px"
  campo:
    backgroundColor: "{colors.bianco}"
    textColor: "{colors.nero}"
    rounded: "{rounded.campo}"
    padding: "13px 16px"
    height: "52px"
  riquadro:
    backgroundColor: "{colors.grigio-1}"
    rounded: "{rounded.r}"
    padding: "clamp(20px, 3vw, 32px)"
---

# Design System: VERA

Direzione «B Manifesto», scelta da Jacopo il 24/12/2026 fra tre. Vale per tutte le pagine tranne «Il percorso», che ha un suo impianto. Fonti: ultima presentazione del Gruppo 08 (foto e disegni), `../VERA_libreria/`, `../LEZIONI.md` e il codice costruito. La versione precedente (teche a capsula, vetro, pillole, parole giganti in testa) è archiviata in `../lavori/2026-12-24_rifacimento-pagine/prima/` e non va ripresa.

## Overview

**Creative North Star: «Ogni schermo è un manifesto della campagna»**

Lo schermo è diviso in due: da una parte una foto della campagna o l'oggetto, a tutto campo su grigio chiaro; dall'altra un colore pieno con il segno del logo in alto e una frase grande in CashMarket in basso. Lati e colori si alternano scendendo. È la stessa costruzione dei manifesti del gruppo, usata come sistema di pagina.

Rifiuti confermati: schede tutte uguali, cornici a capsula, vetro e sfocature, ombre, frecce nei cerchi, titoletti sopra i titoli, frasi a effetto scritte da noi, dispositivo o persone generati.

## Colors

- **Colori pieni** (fucsia, lime, giallo, azzurro): metà manifesto, fasce di testa, tessere. Il testo sopra è sempre nero.
- **Nero**: pulsanti, barra del totale, piè di pagina, filetti di 1,5 px.
- **Grigio foto** (`--fondo-foto`, #F1F1F1): dietro persone e oggetti scontornati. **Bianco**: dietro i disegni tecnici e nelle pagine da leggere o compilare.
- **La regola del contatto.** Due campi dello stesso colore non si toccano mai, e un dispositivo non sta sul suo stesso colore, salvo la foto con il fondo colorato del gruppo. In home ogni VERA ha il suo campo: giallo su fucsia, fucsia su lime, lime su azzurro, azzurro su giallo.
- **La regola dell'azione.** Sul bianco pulsanti e link sono neri. Il colore fa da pulsante solo sulla barra nera del configuratore.

## Typography

- **CashMarket Bold Rounded** per titoli, prezzi, nomi; **Geist** per ciò che si legge e si usa (resta, Jacopo 24/12/2026).
- **Titolo del manifesto**: misurato dal componente sulla parola più lunga, così nessuna parola si spezza; tetto 8rem e 13-15% dell'altezza dello schermo. Spaziatura mai sotto -0,04 em.
- **Parola** (`.man-parola`): «dai!» in Acquista, «ovunque!» in Dove siamo e «404». Si misura sulle lettere (`--n`).
- I testi ufficiali non si riscrivono; tutto il resto è un'etichetta descrittiva. Mai maiuscole e minuscole mescolate nella stessa frase da manifesto.
- Prezzi e quantità in cifre tabellari, mai a capo.

## Layout

- Margine unico `clamp(20px, 4vw, 64px)` per testata, manifesti, fasce e contenuto; contenuto fino a 1600 px.
- Metà e metà da 861 px in su; sotto si impila, immagine sopra (40% dell'altezza nel primo schermo, 48% negli altri).
- Nelle fasce e nelle sezioni a due colonne il testo della seconda colonna parte a metà schermo più il margine, in asse col testo dei manifesti.
- Ogni fila scorre in modo nativo; il 3D ha sempre uno spazio suo e non copre testi.

## Elevation & Depth

Piatto. La profondità la danno le foto e il 3D. Niente vetro, sfocature o ombre su menu, cassetto, pulsanti e riquadri.

## Shapes

Campi di colore e foto: raggio 0. Pulsanti, campi, riquadri e selettori: 12 px, un solo raggio. Cerchi solo per i campioni colore e gli avatar.

## Components

- **Manifesto** (`Manifesto.astro`): foto o slot «immagine», colore, segno, titolo, testo, un'azione. `altezza` schermo o medio, `inverti` per cambiare lato, `modo` riempi o intero.
- **Segno** (`Segno.astro`): le due «e» del logo, in alto a sinistra nel campo di colore. Una volta per manifesto.
- **Foto** (`Foto.astro`, elenco in `data/foto.ts`): immagini dell'ultima presentazione, preparate da `scripts/foto-presentazione.py`.
- **TestaPagina**: fascia piena bassa con titolo e testo, per carrello, checkout, pagamento, account e pagine legali.
- **Scaffale**: i quattro dispositivi, foto e colore affiancati. Uno solo per schermata: due cose con la stessa funzione si uniscono.
- **SceltaCharm** e `/charm`: 72 faccine (`data/emoji.ts`, slide 44) e una frase libera fino a 40 caratteri. La frase la scrive il cliente: in pagina entra sempre come testo, mai come HTML.
- **VideoVera**: lancio, confezione, interfaccia; muti in automatico, con pausa.
- **Interfaccia** e **Componenti** (Come funziona): il video dentro lo schermo della foto frontale coi passaggi accanto; i nove pezzi con punto e linea sulla foto.
- **Scena** (home, 24/12/2026): VERA occupa quasi tutta l'altezza fin dall'apertura; il pay-off, su due righe, sta subito sotto, dietro la sua punta, e resta leggibile ma mai protagonista (3,6vw, tetto 5,5rem); a destra la scelta del colore e «Scopri VERA …». Niente prezzo né descrizione. Scorrendo gira, si avvicina e il suo schermo nero riempie la finestra; da lì sale il film. Il testo svanisce tutto insieme prima che il modello cresca. In home non entra nulla che stia già in un'altra pagina.
- **Luoghi**, **Persone**, **Spoiler** (Dove siamo): un luogo alla volta, foto intera, nome in una fascia col colore del manifesto che resta ferma finché passa la foto.
- **Confezione** e **PuntoVendita** (negozio).
- **Pulsante**: nero, rettangolare, alto almeno 52 px, senza freccia; #262626 al passaggio, #3A3A3A alla pressione, mai `scale`. Una sola azione principale per blocco.
- **Selettore** (colori, filtro, linguette): segmenti uniti in un contorno nero, quello scelto è nero.
- **Moduli**: etichetta sopra, bordo `--bordo-campo` di 1,5 px, errore scritto sotto il campo.
- **Passaggi dell'acquisto**: tre segmenti a tutta larghezza («quasi fatto», «manca poco giuro», «per davvero»); è l'unica numerazione insieme ai due passi del configuratore.
- **Testata**: bianca, sempre visibile, hamburger a ogni larghezza, logo al centro, account e carrello. Il fondo è bianco al 99,6%: con un fondo del tutto opaco Chrome taglia in basso il 3D che le passa sotto. **Menu** e **cassetto**: bianchi pieni.

### VERA 3D (componente firma)
Dal 24/12/2026 il modello è la v05 (`vera-v05.glb`, Draco, 554 KB): interno, fori e rotella arrivano dal file, il circuito prende il colore della scocca più scuro. Il modello vero in vetro colorato traslucido. Dal 28/11/2026 (richiesta di Jacopo, come nella slide 35) la scocca è trasparente (trasmissione 0,9, tinta leggera) e lascia vedere l'interno. Vale per tutti i modelli 3D del sito. Sullo schermo non c'è nessuna interfaccia (Jacopo, 24/12): se un giorno si rimette, deve seguire l'inclinazione dello schermo. Con il cursore «Gira VERA» (`Vera3DGirevole`, input range da -180° a 180°, attivo anche col movimento ridotto, solo nelle schede dei colori) il modello gira con la stessa molla del cursore del mouse. Mostra subito la foto statica del colore e la sostituisce con il modello quando è pronto (dissolvenza di 240 ms); senza WebGL resta la foto. Segue il cursore su tutta la hero con una molla a smorzamento critico (rigidità 70, smorzamento 16,7: arriva senza oscillare); al tocco si trascina in orizzontale con inerzia, lasciando libero lo scorrimento verticale. Il cambio di colore del guscio è un'interpolazione morbida. Fuori schermo non disegna.

### Movimento
- **Curve:** uscita `cubic-bezier(.23, 1, .32, 1)`, spostamenti `cubic-bezier(.77, 0, .175, 1)`, cassetti `cubic-bezier(.32, .72, 0, 1)`.
- **Durate:** 160 ms per gli stati (colore di pulsanti e link), 240 ms per il cambio colore della fascia, delle schede e delle viste, fino a 420 ms per cassetti ed entrate. L'uscita è più rapida dell'entrata.
- **Molla del 3D:** vedi VERA 3D. È guidata dall'utente, quindi resta attiva col movimento ridotto.
- **Movimenti automatici:** la fluttuazione del modello 3D (i charm appesi della vecchia home sono stati tolti il 24/12/2026). Si spengono col movimento ridotto (`data-movimento-automatico`, classe `motion-ridotto` su `<html>`).
- Un solo momento costruito per pagina: in home è la scena legata allo scorrimento (`impostaScena` in `vera3d.ts`), che col movimento ridotto o senza WebGL non parte e lascia modello e film uno sotto l'altro; i ritratti, in «Dove siamo», girano da soli, con pausa, anche col movimento ridotto (Jacopo).
- **Vibrazione (Rifinitura):** quando si aggiunge un prodotto, il contatore del carrello e, a cassetto aperto, la miniatura appena aggiunta danno un breve «bzz» come il dispositivo: scossa orizzontale di ±2 px con rotazione di ±1,5°, 380 ms, mai `scale` (Web Animations in `Base.astro`). Col movimento ridotto niente scossa: il contatore lampeggia di fucsia per 700 ms.
- **Passaggio tra le pagine (Rifinitura):** View Transitions tra documenti, senza JavaScript (`@view-transition` in `global.css`). La testata resta ferma; la pagina vecchia svanisce in 160 ms, la nuova sale di 14 px e si mette a fuoco da una sfocatura di 4 px in 360 ms. Col movimento ridotto solo dissolvenza. Solo Chrome ed Edge; altrove cambio diretto.
- **Domande che si aprono (Rifinitura):** l'altezza della risposta passa da 0 ad auto in 320 ms con la curva d'uscita (`::details-content`, `interpolate-size`). È guidata dal clic, quindi resta col movimento ridotto; senza supporto la risposta compare di colpo.

### Provenienza delle immagini
Tutte le immagini vengono dalla libreria `../VERA_libreria/` (indice in `../VERA_libreria/README.md`): render scontornati del dispositivo nei quattro colori e nelle viste da `02_prodotto/render-v05/` (rifatti con `scripts/foto-v05.mjs`; l'esploso resta quello vecchio), modello 3D da `02_prodotto/modello-3d/v05/vera-v05.glb`, foto della campagna da `05_campagna/`, logo da `01_brand/logo/` (tracciato della slide 20, aggiornato il 24/12/2026; il precedente è in `versione-precedente/`). Le foto dei charm (`03_charm/foto-vere/`, nel sito `public/img/charm-vere/`) sono ritagliate dalle slide 41-45 della presentazione Figma. L'unica parte generata con AI è il fondo delle foto in studio delle schede (`public/img/scheda/<colore>-pedana.webp`): fondo generato senza il dispositivo, corretto al colore del brand, con sopra il render vero. Origine in `../VERA_libreria/02_prodotto/fondi-generati/PROVENIENZA.md`.

## Do's and Don'ts

### Do:
- **Do** dare a ogni schermo una sola frase grande e una sola azione.
- **Do** alternare lato e colore da un manifesto al successivo.
- **Do** partire dalle foto dell'ultima presentazione e guardare l'inquadratura a 390 e a 1440 px: volto e dispositivo devono restare dentro.
- **Do** lasciare attivo col movimento ridotto tutto ciò che muove l'utente.

### Don't:
- **Don't** riprendere teche, vetro, pillole con la freccia o parole giganti di apertura.
- **Don't** mettere sottolineature decorative, effetti sulle scritte, `scale` o rimbalzi.
- **Don't** usare un colore del brand per pulsanti o link sul bianco.
- **Don't** scrivere frasi narrative al posto del gruppo.
- **Don't** generare con l'IA il dispositivo o le persone.
