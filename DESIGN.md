# VERA, sistema visivo

Fondamenta del sito (Fase 1). Il «mondo» della home, composto sul video di riferimento, si definisce nella Fase 3 e si aggiunge qui. Fonti: presentazione Figma del Gruppo 08 (slide Palette, Font, Logo), `../VERA_libreria/01_brand/`, `../LEZIONI.md`. Il kit di taste non è collegato: ne sono riprese solo le regole elencate in LEZIONI.md.

## Colore

| Token | Valore | Uso |
|---|---|---|
| `--bianco` | #FFFFFF | fondo di tutte le pagine |
| `--nero` | #000000 | testo, pulsante principale, fasce scure |
| `--grigio-1` | #F2F2F2 | superfici leggere (campi, riquadri) |
| `--grigio-2` | #E3E3E3 | filetti e bordi |
| `--voce` | #555555 | testo secondario (7,5:1 sul bianco) |
| `--fucsia` `--lime` `--giallo` `--azzurro` | #F82DBB #9AF51B #FFEE00 #009ADE | prodotto, campioni, fasce di colore, campagne |
| `--errore` | #B3006B | errori dei moduli, sempre con testo |

I quattro colori del brand non fanno da colore d'azione: sul bianco giallo e lime non reggono il contrasto. Le azioni sono nere. Su un fondo colorato il testo è nero (sul giallo, sul lime e sull'azzurro), oppure bianco solo se il contrasto regge.

## Tipografia

- **CashMarket Bold Rounded** (`--f-titoli`, file in `public/fonts/`, © Cash App): titoli, parola gigante, frasi delle campagne. Un solo peso. Spaziatura tra -0,02 e -0,04 em, mai più stretta.
- **Geist** (`--f-testo`, SIL OFL): testo, interfaccia, numeri. Light 300 per i «pensieri», 400 per il testo, 500-600 per l'interfaccia.
- Scala: h1 `clamp(2.5rem, 6vw, 5.5rem)`, h2 `clamp(2rem, 4vw, 3.5rem)`, h3 `clamp(1.25rem, 2vw, 1.625rem)`, testo 1rem/1.55, piccolo 0.875rem. Giustezza del testo 60-70 caratteri. Numeri tabellari per prezzi e quantità.

## Spazio e griglia

- Unità 8 px. Contenitore `.wrap` largo `min(100% - 2 × margine, 1280px)`, margine `clamp(20px, 5vw, 80px)`: bordi sinistro e destro uguali ovunque.
- Griglia a 12 colonne con spazio di 24 px da 1024 px in su; sotto si impila.
- Raggi: 0 per le fasce a tutta larghezza; 16 px per riquadri e immagini; 999 px per pulsanti e campioni.

## Componenti

- **Pulsante principale**: pillola nera, testo bianco, 48 px di altezza, con freccia in un cerchio (dal video). **Secondario**: contorno nero. **Link nel testo**: sottolineato, ed è l'unica sottolineatura ammessa.
- **Stati**: al passaggio del mouse cambia il colore di fondo; alla pressione si scurisce. Nessuna riduzione né rimbalzo, nessuna sottolineatura animata. Focus: anello nero di 2 px con 3 px di distacco.
- **Intestazione** (dal video): navigazione impilata a sinistra, logo al centro, carrello a destra; sul telefono menu a tutto schermo.
- **Moduli**: etichetta sopra, aiuto e errore sotto il campo, testo a 16 px, `role="status"` per gli esiti.
- **File di contenuti**: scorrimento orizzontale nativo, con frecce per mouse e tastiera.

## Movimento

- Curve: uscita `cubic-bezier(.23,1,.32,1)`, spostamenti `cubic-bezier(.77,0,.175,1)`. Durate: 150-200 ms per gli stati, fino a 420 ms per i cassetti. L'uscita è più rapida dell'entrata.
- **Movimento ridotto** (`prefers-reduced-motion`, classe `motion-ridotto` su `<html>`): si spengono solo i movimenti automatici (fluttuazione, animazioni a ciclo, entrate). Restano il 3D che segue il cursore, il trascinamento e lo scorrimento delle file.
- Un solo momento costruito per pagina.

## Superfici del browser

Selezione nera con testo bianco, cursore di testo nero, barra di scorrimento sottile grigia, anello di focus nero, sottolineatura con distacco di 0,18 em.
