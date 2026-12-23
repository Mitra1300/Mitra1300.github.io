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
    fontSize: "8.6cqi"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.03em"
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
  campo: "10px"
  r: "16px"
  teca: "999px"
  pillola: "999px"
spacing:
  unita: "8px"
  griglia: "24px"
  margine: "clamp(20px, 5vw, 80px)"
  larghezza: "1280px"
  sezione: "clamp(64px, 9vw, 128px)"
  testata: "76px"
  testata-reale: "142px da 861 px, 76px fino a 860 px (misurata da Testata.astro)"
components:
  pulsante:
    backgroundColor: "{colors.nero}"
    textColor: "{colors.bianco}"
    typography: "{typography.label}"
    rounded: "{rounded.pillola}"
    padding: "0 8px 0 22px"
    height: "48px"
  pulsante-hover:
    backgroundColor: "#262626"
  pulsante-premuto:
    backgroundColor: "#3A3A3A"
  pulsante-secondario:
    backgroundColor: "transparent"
    textColor: "{colors.nero}"
    rounded: "{rounded.pillola}"
    padding: "0 22px"
    height: "48px"
  pulsante-icona:
    backgroundColor: "transparent"
    textColor: "{colors.nero}"
    rounded: "{rounded.pillola}"
    padding: "0 12px"
    size: "44px"
  scheda-colore:
    backgroundColor: "transparent"
    textColor: "{colors.nero}"
    typography: "{typography.title}"
    rounded: "{rounded.pillola}"
    padding: "0 22px"
    height: "48px"
  scheda-colore-attiva:
    backgroundColor: "{colors.nero}"
  campione:
    rounded: "{rounded.pillola}"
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
  teca:
    rounded: "{rounded.teca}"
---

# Design System: VERA

Fonti: presentazione Figma del Gruppo 08 (slide Palette, Font, Logo), `../VERA_libreria/01_brand/`, `../LEZIONI.md` e il codice costruito (`src/styles/global.css`, `src/layouts/Base.astro`, `src/components/`, la home `src/pages/index.astro`, `src/scripts/vera3d.ts`). Le fondamenta valgono dalla Fase 1; il mondo della home è stato costruito e approvato nella Fase 3. Il kit di taste non è collegato: ne sono riprese solo le regole elencate in LEZIONI.md. Le intestazioni delle otto sezioni restano in inglese perché gli strumenti che leggono DESIGN.md le riconoscono per nome.

## Overview

**Creative North Star: «Il manifesto con il corpo in mezzo»**

VERA è un manifesto tipografico: parole enormi in CashMarket su bianco pieno e, in mezzo alle parole, l'oggetto vero, che segue il cursore senza mai coprirle. Il sito mette in relazione ciò che si dice (la tipografia) con ciò che si sente (il dispositivo, i charm fotografati, il colore che riempie una fascia). La struttura della home viene dal video di riferimento «HUSH»: hero tipografica con il prodotto sopra, fascia di colore con i prodotti in cornici ad arco, collage con il logo gigante, fondo bianco, pochissimo testo.

La densità è bassa: poche frasi, tutte dai testi ufficiali, e grandi aree di bianco. Il colore non decora: i quattro colori del brand sono i colori del dispositivo e compaiono dove compare VERA. Il nero fa le azioni. La profondità viene dall'oggetto 3D e dalla traslucenza, non dalle ombre.

Rifiuti confermati: la landing a schede tutte uguali, l'hero con la foto di sfondo, il dispositivo o le persone disegnati in SVG, il rosa cipria di HUSH, testi inventati o in inglese.

**Key Characteristics:**
- Pay-off gigante in CashMarket diviso attorno a una colonna centrale riservata al modello 3D.
- Bianco pieno e nero; un solo colore del brand alla volta, quello del dispositivo scelto.
- Pillola nera con la freccia nel cerchio come unica azione principale.
- Teche a capsula di vetro sopra la fascia di colore.
- Prodotto e charm veri, fotografati o in 3D, sempre grandi.
- Movimento guidato dall'utente sempre attivo; movimento automatico solo dove il sistema lo consente.

## Colors

Bianco e nero come struttura, quattro colori saturi del dispositivo come materia, mai come colore d'azione.

### Primary
- **Nero** (`nero`): testo, pulsante principale, scheda colore attiva, fasce scure (piè di pagina), anello di focus, selezione del testo. Al passaggio del mouse il pulsante passa a #262626, alla pressione a #3A3A3A.

### Colori del dispositivo
- **Fucsia** (`fucsia`): colore iniziale della fascia in home, colore del logo gigante del collage e del logo nel piè di pagina, pallino accanto alla voce attiva della navigazione, colore della frase del charm al passaggio del mouse.
- **Lime** (`lime`), **Giallo** (`giallo`), **Azzurro** (`azzurro`): con il fucsia, i quattro colori traslucidi di VERA. Riempiono la fascia colore, i campioni, i gusci del modello 3D, le campagne.

### Neutral
- **Bianco** (`bianco`): fondo di tutte le pagine e della testata.
- **Grigio chiaro** (`grigio-1`): superfici leggere, campi, riquadri, stato premuto del pulsante a icona.
- **Grigio filetto** (`grigio-2`): filetti, bordi, bordo a riposo del pulsante a icona.
- **Voce** (`voce`): testo secondario, voci di navigazione non attive, micro-titolo della hero (7,5:1 sul bianco).
- **Errore** (`errore`): errori dei moduli, sempre accompagnato da testo.
- Il «what if» del collage parte da un grigio #767676 (4,5:1 sul bianco) e arriva al nero: è un valore della sola animazione di scurimento, non un token di uso generale.

### Named Rules
**La regola del colore che è il prodotto.** I quattro colori del brand compaiono dove compare VERA: fascia, campioni, gusci, campagne, logo. Non fanno da colore d'azione, perché sul bianco giallo e lime non reggono il contrasto: le azioni sono nere.

**La regola della fascia.** La fascia colore prende il colore da una sola variabile (`--c`) impostata sulla sezione; le schede la cambiano con una transizione di 240 ms sullo sfondo. Tutto ciò che sta sulla fascia è nero (testo, bordi, pillole), così regge su fucsia, lime, giallo e azzurro; la scheda attiva rovescia il rapporto, fondo nero e testo nel colore `--c`.

**La regola del testo sul colore.** Su un fondo colorato il testo è nero; bianco solo se il contrasto regge. Le coppie di colori dei manifesti si usano solo per testo grande.

## Typography

**Display Font:** CashMarket Bold Rounded (con Geist, Helvetica Neue, Arial)
**Body Font:** Geist (con Helvetica Neue, Arial), caricato da Google Fonts, pesi 300-700

**Character:** un grassetto arrotondato, pieno e un po' infantile, che parla forte come un manifesto alla fermata; accanto, un grottesco neutro e preciso per tutto ciò che si legge o si usa.

### Hierarchy
- **Display** (CashMarket 700, `8.6cqi`, 0,95, -0,03 em): solo il pay-off della hero, dimensionato sulla larghezza del suo contenitore. Al telefono sale a `11.5cqi` e ogni riga resta intera.
- **Headline** (CashMarket 700, `clamp(2.5rem, 6vw, 5.5rem)`, 0,95, -0,035 em): h1 delle pagine interne. In home l'h1 è volutamente piccolo (`clamp(1.375rem, 2vw, 1.75rem)`, 1,1) perché la voce grande è il pay-off.
- **Headline di sezione** (CashMarket 700, `clamp(2rem, 4vw, 3.5rem)`, 1, -0,03 em): h2; il «what if» del collage usa `clamp(2rem, 3.6vw, 3.25rem)` con interlinea 1,02.
- **Title** (CashMarket 700, `clamp(1.25rem, 2vw, 1.625rem)`, -0,02 em): h3, schede colore (`clamp(1.125rem, 2vw, 1.625rem)`), prezzo della fascia, frasi dei charm, pay-off del piè di pagina, voci del menu in riga.
- **Body** (Geist 400, 1rem, 1,55): testo corrente, giustezza 60-70 caratteri (`max-width` 52-65 ch). Il paragrafo del collage sale a `clamp(1.0625rem, 1.3vw, 1.25rem)`.
- **Pensiero** (Geist 300): i «pensieri», le frasi sussurrate.
- **Label** (Geist 600, 0.9375rem): pulsanti, etichette dei campi, voce attiva della navigazione. Testo piccolo 0.875rem/1,45.

### Named Rules
**La regola del peso unico.** CashMarket ha un solo peso (Bold Rounded, 700) e si usa sempre in grassetto, con spaziatura tra -0,02 e -0,04 em, mai più stretta: con CashMarket le lettere si toccano presto. Vale per ogni uso, anche per le domande che si aprono e per i numeri dei passaggi.

**La regola delle cqi.** La tipografia gigante si misura sul contenitore (`container-type: inline-size`, unità `cqi`), non sulla finestra: così il pay-off riempie esattamente le colonne laterali della hero a ogni larghezza.

**La regola dei numeri.** Prezzi e quantità usano numeri tabellari e non vanno mai a capo.

## Layout

- Unità 8 px. Contenitore `.wrap` largo `min(100% - 2 × margine, larghezza)`: bordi sinistro e destro uguali ovunque.
- Griglia a 12 colonne con spazio di 24 px da 1024 px in su; sotto si impila. Le sezioni hanno un respiro verticale di `clamp(64px, 9vw, 128px)`.
- Punti di rottura osservati: 760 px (hero del telefono), 860 px (testata, fascia, collage, collezione), 1024 px (griglia a 12).

### La home, dall'alto in basso (rifatta il 28/11/2026 su richiesta di Jacopo)
1. **Hero**. VERA 3D in una riga sua, centrata (`min(46svh, 440px)` di altezza, al telefono `min(40svh, 340px)`); sotto, il pay-off su due righe intere e centrate («non per dire,» / «ma per davvero»), grande quanto la larghezza permette (`100cqi / (caratteri × 0,6)`, al massimo 9,5rem: 152 px a 1440). Sotto ancora, centrati: h1, la riga ufficiale «Vera confronta le parole che usi con quello che senti» con il prezzo, e la pillola «Scegli il tuo colore». Nessuna parola divisa ai lati dell'oggetto.
2. **Fascia colore**. Sfondo `--c` a tutta larghezza, schede colore centrate in alto, poi VERA 3D in una teca di vetro con sotto il cursore «Gira VERA» (componente `Vera3DGirevole`), e un piede con nome e prezzo a sinistra e la pillola «Vedi VERA [colore]» a destra. Le schede cambiano colore alla fascia e al modello.
3. **Persone**. I ritratti della campagna con VERA in mano (spostati qui da chi siamo), in una fila che scorre in modo nativo.
4. **Filosofia e campagna** (la pagina finisce qui). Testo a sinistra («what if» che si scurisce, paragrafo dell'interazione, pulsante secondario), foto della campagna a destra; lo chiude il logo a tutta larghezza in fucsia, con due charm traslucidi appesi nelle zone libere tra le lettere, mai sopra un testo. La collezione dei charm è stata tolta.

### Named Rules
**La regola della riga riservata.** Il modello 3D vive in uno spazio suo (dal 28/11 una riga sopra il pay-off); il testo non può finirci sotto a nessuna larghezza. Qualunque oggetto sopra la tipografia ha un'area riservata verificata da 320 px in su.

**La regola della fila nativa.** Ogni fila di contenuti scorre con dito, rotella e frecce anche senza JavaScript (`overflow-x: auto` con aggancio); le frecce sono un aiuto in più, non l'unico modo.

## Elevation & Depth

Il sistema è piatto. La profondità la danno il modello 3D (vetro colorato traslucido con ambiente di luce) e il vetro: teche a capsula sopra la fascia colore (riflesso che svanisce e filo di luce, mai un velo bianco pieno), barra del configuratore, cassetto, menu del telefono e frecce. Non ci sono ombre su pulsanti, riquadri o immagini.

### Shadow Vocabulary
- **Charm appeso** (`filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.18))`): solo sui charm scontornati che pendono sopra il logo, per staccarli dal colore pieno.
- **Anello del campione** (`box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12)`, selezionato con anello bianco di 3 px e nero di 5 px): è un bordo, non un'elevazione.

### Named Rules
**La regola del vetro.** Ciò che sta sopra il colore è traslucido, non sollevato: il dispositivo è di plastica traslucida, e le superfici che lo incorniciano ne riprendono la materia.

## Shapes

- **Pillola** (999 px): pulsanti, schede colore, pulsanti a icona, contatore del carrello, campioni (cerchi).
- **Teca a capsula** (999 px, proporzione 4:5; era l’arco `999px 999px 28px 28px` del video, sostituito il 26/11 su richiesta di Jacopo): le cornici dei render e del 3D in tutto il sito. Curva sopra e sotto come il guscio di VERA.
- **Riquadro e immagine** (16 px): riquadri grigi, foto della campagna.
- **Campo** (10 px): input, select, textarea.
- **Fascia** (0): le sezioni a tutta larghezza non hanno raggio.
- **Freccia nel cerchio**: cerchio di 32 px con bordo di 1,5 px nel colore del testo e freccia a tratto di 14 px, dentro la pillola.
- Icone a tratto di 1,5 px su griglia 24 (stile Solar), sempre SVG in linea.

## Components

### Buttons
Nero, pieno, sicuro; il clic si sente nel colore, mai nella forma.
- **Shape:** pillola (999 px), altezza 48 px.
- **Primary:** fondo nero, testo bianco Geist 600 0.9375rem, imbottitura `0 8px 0 22px` con la freccia nel cerchio a destra; senza freccia `0 22px`.
- **Hover / Focus:** al passaggio del mouse #262626, alla pressione #3A3A3A, transizione di 160 ms sul colore. Focus: anello nero di 2 px con 3 px di distacco (bianco sui fondi scuri).
- **Secondario:** contorno nero di 1,5 px su fondo trasparente; al passaggio diventa nero pieno.
- **Pulsante a icona:** pillola di almeno 44 × 44 px, bordo grigio filetto che diventa nero al passaggio, fondo grigio chiaro alla pressione. Sulla fascia le frecce della fila sono di vetro (`.vetro`) con bordo nero.

### Schede colore
Il titolo visivo della fascia sono le schede stesse.
- **Style:** pillole di 48 px con bordo nero di 2 px, testo CashMarket nero su fondo trasparente.
- **State:** attiva = fondo nero e testo nel colore della fascia (`aria-pressed`); al passaggio, velo nero all'8%. Cambio di fondo e testo in 240 ms. Focus: anello nero di 3 px.
- **Effetto:** una scheda cambia `--c` della fascia, il colore del modello 3D girevole nella teca (dal 28/11 al posto delle tre viste), nome, prezzo e link del pulsante.

### Teca a capsula (`.cornice-arco`)
- **Forma:** capsula, raggio 999 px, proporzione 4:5.
- **Sul bianco** (negozio, schede, come funziona): tinta del colore al 24% sul bianco, con un riflesso bianco che svanisce a metà altezza, filo di luce sul bordo alto e bordo nero al 6%.
- **Sopra il colore** (`.cornice-arco--vetro`: fascia della home, configuratore): nessun riempimento, solo vetro (riflesso al 20% che svanisce, filo di luce, bordo bianco al 50%). Mai un velo bianco pieno: slava il colore e il prodotto.
- **Contenuto:** il render scontornato al centro (`object-fit: contain`, altezza 84% o imbottitura 12% 10%), lontano dai bordi curvi.

### Campioni colore
- Cerchi di 44 px nel colore `--c`, filetto interno nero al 12%; selezionato con doppio anello bianco 3 px e nero 5 px.

### Inputs / Fields
- **Style:** etichetta sopra (Geist 600), campo di almeno 52 px, bordo #BDBDBD di 1,5 px, raggio 10 px, testo a 16 px; aiuto ed errore sotto il campo.
- **Hover:** bordo grigio voce (`voce`); con il mouse soltanto.
- **Focus:** bordo nero e anello nero di 2 px con 1 px di distacco.
- **Error:** bordo e messaggio nel colore errore, messaggio in 600; gli esiti in `role="status"`.
- **Blocco modulo** (`.blocco-modulo`, su `<fieldset>`): legenda in CashMarket `clamp(1.5rem, 2.4vw, 2rem)`, campi sotto con 16 px di spazio; i blocchi successivi sono separati da un filetto grigio. Due campi affiancati con `.coppia-campi` (vanno a capo sotto 220 px ciascuno).
- **Scelta a scheda** (`.scelta-scheda`, label con radio): tutta la scheda è cliccabile, raggio 16 px, bordo grigio filetto; selezionata = bordo nero e fondo grigio chiaro; il focus da tastiera è un anello sulla scheda, non sul pallino. Per metodo di spedizione e di pagamento.

### Vetro (Rifinitura)
Il «liquid glass» di VERA: la regola del vetro applicata alle superfici sotto cui scorre la pagina.
- **Dove:** barra del totale del configuratore, cassetto del carrello, teca del 3D girevole sopra la fascia, frecce della fila sopra la fascia colorata. **Non sulla testata**: provato e tolto il 26/11 (su Windows il vetro restava a fascia); la testata è bianca piena. Mai sui riquadri appoggiati sul bianco (riepiloghi, checkout), dove il vetro non si vede e conta la leggibilità.
- **Materia** (classe `.vetro`): velo bianco al 60% con un riflesso di luce su tutta l’altezza (bianco dal 34% in alto al 6% in basso, mai tagliato a metà), sfocatura di 18 px e saturazione 2,1 di ciò che sta dietro, filo di luce sul bordo alto, filo più tenue sul basso, bordo bianco al 45%. Nessuna ombra.
- **Rifrazione** (classe `.vetro--liquido`, solo sulla barra del configuratore): filtro SVG `#vetro-liquido` in `Testata.astro`, due mappe di spostamento che piegano ciò che passa sotto i bordi verso l'interno, come una lente. Solo su Chromium; altrove resta il vetro con il riflesso. Mai sui pannelli alti, dove la lente deformerebbe metà del contenuto.
- **Testo secondario sul vetro** (`--vetro-testo`, #2F2F2F: grigio voce al 55% col nero): regge 4,5:1 anche quando sotto passa una sezione nera.
- **Mai un `view-transition-name` sull’elemento col vetro**: ne rompe lo sfondo sfocato (il vetro della testata restava su una fascia sola). Il passaggio tra pagine usa la barra interna e `<main>`.
- **Trasparenza ridotta** (`prefers-reduced-transparency`, su Windows «Effetti di trasparenza» spenti): il vetro si attenua (velo al 70%, saturazione 1,9), non si spegne.

### Acquisto e servizio (Fase 5c)
Precisione prima dell'effetto: la stessa testa con parola gigante, ma bassa, e componenti condivisi.
- **Testa bassa** (`<TestaPagina bassa>`): la parola gigante resta larga quanto il contenitore ma non supera il 22% dell'altezza dello schermo (`min(…, 22svh)` nel CSS, rifinito da JavaScript): il contenuto arriva subito. Su carrello, checkout, pagamento, aiuto (giallo), contatti (lime), privacy, termini, cookie.
- **Parola con le gambe**: se la parola gigante contiene g, j, p, q o y, riceve 0,16 em di spazio sotto, così le gambe non toccano la riga dell'h1.
- **Passaggi dell'acquisto** (`acquisto/Passi`): tre pillole numerate con nomi del brand (dal 28/11: «quasi fatto», «manca poco giuro», «per davvero»; il nome tecnico resta per i lettori di schermo in uno `.sr`); quelle fatte sono link, l'attuale è nera con `aria-current="step"`, le successive sono testo grigio. È l'unica numerazione ammessa, perché la sequenza è informazione.
- **Conto** (`.conto`, riepilogo del carrello e dell'ordine): riquadro grigio chiaro di raggio 16 px, fermo a lato da 860 px; voci con etichetta in grigio voce e cifre tabellari; il totale dopo un filetto nero, in CashMarket `clamp(1.75rem, 3vw, 2.25rem)` (`.totale-grande`, usato anche nella conferma dell'ordine). Al telefono sta sotto il modulo.
- **Nota del negozio simulato** (`.nota-simulata`): testo piccolo in grigio voce con un pallino fucsia di 10 px, sempre accanto all'azione che conferma.
- **Domande** (`.domande` / `.domanda` su `<details>`): filetto nero in testa, domanda in CashMarket con un cerchio di 32 px che passa da più a meno; si aprono senza JavaScript.
- **Pagine legali** (`servizio/Documento`): colonna di lettura di 65 caratteri, indice fermo a sinistra da 860 px con la sezione in lettura segnata dal pallino fucsia; al telefono l'indice è una fila di pillole che scorre.
- **404**: fascia fucsia con «404» gigante in CashMarket e lo «0» inclinato di -13° e scivolato in basso, che ci arriva una volta al caricamento (fermo col movimento ridotto); sotto h1, frase e due pulsanti. Al telefono la fascia non è a tutta altezza.

### Navigation
- **Testata** (dal 05/12/2026, richiesta di Jacopo: «sempre hamburger oppure sticky»): barra bianca sempre visibile in alto (`position: sticky`), a ogni larghezza in tre parti: a sinistra il pulsante a pillola «Menu» con l'icona hamburger, al centro il logo (28 px), a destra l'icona dell'account (porta a `/account`, che rimanda a `/accedi` se non hai fatto l'accesso) e il carrello col contatore. Altezza misurata in `--testata-reale`.
- **Menu**: `<dialog>` a tutto schermo in vetro, con le voci in CashMarket grande (Acquista, Come funziona, Chi siamo, Charm, Configura la tua VERA, Il mio account, Aiuto, Contatti) e un pallino fucsia sulla pagina attuale; entra e esce in dissolvenza (160/220 ms), si chiude con la X, con Esc o scegliendo una voce.
- **Niente effetti sulle scritte** (05/12/2026, richiesta di Jacopo): parole giganti, titoli e pay-off sono fermi. L'unico movimento è una dissolvenza leggerissima dell'intero blocco (`section` dentro `main`) quando entra sullo schermo scorrendo: opacità da 0 a 1 in 600 ms, solo per i blocchi che all'apertura sono sotto lo schermo (classi `is-dissolvi-attesa` e `is-dissolvi`, script in `Base.astro`). Resta anche col movimento ridotto, perché è guidata dallo scorrimento.
- **Piè di pagina** nero: logo fucsia, pay-off in CashMarket, quattro colonne di link (fucsia al passaggio), nota legale sul progetto speculativo e sul negozio simulato.

### Superfici del browser
- Selezione nera con testo bianco, cursore di testo nero, barra di scorrimento sottile grigia (nero al 35%), anello di focus nero, link «Vai al contenuto» a pillola nera che compare al focus.

### VERA 3D (componente firma)
Dal 24/12/2026 il modello è la v05 (`vera-v05.glb`, Draco, 554 KB): interno, fori e rotella arrivano dal file, il circuito prende il colore della scocca più scuro. Il modello vero in vetro colorato traslucido. Dal 28/11/2026 (richiesta di Jacopo, come nella slide 35) la scocca è trasparente (trasmissione 0,9, tinta leggera) e lascia vedere l'interno. Vale per tutti i modelli 3D del sito. La schermata «in ascolto» è opaca e sta davanti al guscio. Con il cursore «Gira VERA» (`Vera3DGirevole`, input range da -180° a 180°, attivo anche col movimento ridotto) il modello gira con la stessa molla del cursore del mouse. Mostra subito la foto statica del colore e la sostituisce con il modello quando è pronto (dissolvenza di 240 ms); senza WebGL resta la foto. Segue il cursore su tutta la hero con una molla a smorzamento critico (rigidità 70, smorzamento 16,7: arriva senza oscillare); al tocco si trascina in orizzontale con inerzia, lasciando libero lo scorrimento verticale. Il cambio di colore del guscio è un'interpolazione morbida. Fuori schermo non disegna.

### Charm
Foto vere, scontornate, in versione opaca (collezione, su bianco) e traslucida (appesi sopra il logo). In collezione, al passaggio del mouse il charm ruota di -3° in 240 ms e la frase diventa fucsia. Sopra il logo oscillano da soli (vedi Movimento).

### Account e rubrica (05/12/2026)
Simulati, tutto nel browser (`src/scripts/account.ts`). `/accedi`: testa bassa azzurra «entra», linguette a pillola Accedi / Crea account, password con «Mostra». `/account`: testa bassa fucsia «ciao!», tessera nera col codice amico in lime (formato VERA-XXXX-XXXX, alfabeto senza caratteri ambigui) con «Copia il codice» e, dove c'è, «Condividi»; rubrica a schede con avatar tondo (foto oppure iniziali in CashMarket sul colore scelto, come la rubrica del telefono), stella fucsia per le preferite, ricerca da 4 persone in su; profilo; uscita. La scheda della persona è un `<dialog>`: foto ritagliata nel cerchio (trascina e ingrandisci, salvata a 256 px JPEG), codice amico, nome scelto da te, colore delle iniziali, preferita e anteprima sullo schermo tondo di VERA.

### Movimento
- **Curve:** uscita `cubic-bezier(.23, 1, .32, 1)`, spostamenti `cubic-bezier(.77, 0, .175, 1)`, cassetti `cubic-bezier(.32, .72, 0, 1)`.
- **Durate:** 160 ms per gli stati (colore di pulsanti e link), 240 ms per il cambio colore della fascia, delle schede e delle viste, fino a 420 ms per cassetti ed entrate. L'uscita è più rapida dell'entrata.
- **Molla del 3D:** vedi VERA 3D. È guidata dall'utente, quindi resta attiva col movimento ridotto.
- **Movimenti automatici:** l'oscillazione dei charm appesi (rotazione da -4° a 5°, cicli di 4,6 s e 5,4 s sfasati), la fluttuazione del modello 3D e l'animazione del suo schermo. Tutti si spengono col movimento ridotto (`data-movimento-automatico`, classe `motion-ridotto` su `<html>`).
- Un solo momento costruito per pagina: in home è lo scurimento del «what if», accanto alla firma permanente del 3D che segue il cursore.
- **Vibrazione (Rifinitura):** quando si aggiunge un prodotto, il contatore del carrello e, a cassetto aperto, la miniatura appena aggiunta danno un breve «bzz» come il dispositivo: scossa orizzontale di ±2 px con rotazione di ±1,5°, 380 ms, mai `scale` (Web Animations in `Base.astro`). Col movimento ridotto niente scossa: il contatore lampeggia di fucsia per 700 ms.
- **Passaggio tra le pagine (Rifinitura):** View Transitions tra documenti, senza JavaScript (`@view-transition` in `global.css`). La testata resta ferma; la pagina vecchia svanisce in 160 ms, la nuova sale di 14 px e si mette a fuoco da una sfocatura di 4 px in 360 ms. Col movimento ridotto solo dissolvenza. Solo Chrome ed Edge; altrove cambio diretto.
- **Domande che si aprono (Rifinitura):** l'altezza della risposta passa da 0 ad auto in 320 ms con la curva d'uscita (`::details-content`, `interpolate-size`). È guidata dal clic, quindi resta col movimento ridotto; senza supporto la risposta compare di colpo.

### Provenienza delle immagini
Tutte le immagini vengono dalla libreria `../VERA_libreria/` (indice in `../VERA_libreria/README.md`): render scontornati del dispositivo nei quattro colori e nelle viste da `02_prodotto/render-v05/` (rifatti con `scripts/foto-v05.mjs`; l'esploso resta quello vecchio), modello 3D da `02_prodotto/modello-3d/v05/vera-v05.glb`, foto della campagna da `05_campagna/`, logo da `01_brand/logo/`. Le foto dei charm (`03_charm/foto-vere/`, nel sito `public/img/charm-vere/`) sono ritagliate dalle slide 41-45 della presentazione Figma. L'unica parte generata con AI è il fondo delle foto in studio delle schede (`public/img/scheda/<colore>-pedana.webp`): fondo generato senza il dispositivo, corretto al colore del brand, con sopra il render vero. Origine in `../VERA_libreria/02_prodotto/fondi-generati/PROVENIENZA.md`.

## Do's and Don'ts

### Do:
- **Do** tenere la colonna centrale del 34% libera per VERA 3D e mettere le parole solo nelle colonne laterali; al telefono, sopra e sotto il modello.
- **Do** misurare la tipografia gigante in `cqi` sul suo contenitore.
- **Do** usare la pillola nera con la freccia nel cerchio per l'azione principale di ogni sezione, una sola per sezione.
- **Do** colorare la fascia con la sola variabile `--c` e tenere nero tutto ciò che ci sta sopra.
- **Do** incorniciare render e 3D nelle teche a capsula (`.cornice-arco`): tinta leggera sul bianco, solo vetro sopra il colore.
- **Do** segnalare passaggio e pressione con il colore (160 ms per gli stati, 240 ms per il cambio colore).
- **Do** sottolineare solo i link dentro un testo corrente (1,5 px, distacco 0,18 em, 2,5 px al passaggio).
- **Do** far scorrere ogni fila in modo nativo, con frecce come aiuto aggiuntivo.
- **Do** lasciare attivo col movimento ridotto tutto ciò che muove l'utente: 3D che segue il cursore, trascinamento, scorrimento delle file, scurimento legato allo scorrimento, cambi di colore.
- **Do** prendere testi e immagini solo dalla libreria e dai testi ufficiali.

### Don't:
- **Don't** mettere sottolineature decorative su titoli, immagini, render, charm, poster o pulsanti, né sottolineature animate.
- **Don't** usare `scale` o rimbalzi alla pressione.
- **Don't** spegnere col movimento ridotto le interazioni guidate dall'utente; si spengono solo autoplay, oscillazioni, fluttuazioni, entrate, parallasse e scroll agganciato. Unica eccezione voluta da Jacopo (28/11/2026): i titoli che si scrivono restano attivi.
- **Don't** lasciare che il modello 3D o un charm copra un testo, a nessuna larghezza.
- **Don't** usare fucsia, lime, giallo o azzurro come colore di pulsanti o link sul bianco.
- **Don't** usare CashMarket con spaziatura più stretta di -0,04 em né in un peso diverso dal grassetto.
- **Don't** disegnare in SVG il dispositivo o le persone, né generare con AI il dispositivo o persone: si generano solo fondi e ambienti, approvati e annotati.
- **Don't** usare nomi di classe generici con due significati; le classi di stato sulla radice sono prefissate (`is-`, `has-`, `motion-`).
