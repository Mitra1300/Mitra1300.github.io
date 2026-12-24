# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 (scelto dall'utente il 25/11/2026): pagine HTML statiche da componenti condivisi; three.js per il modello 3D; GSAP e Lenis previsti per il movimento.

## Users

- **Giuria e docenti dell'Antidisciplinary Lab 2026/27** (Gruppo 08, tema «Sovranità lessicale»): valutano il progetto e devono capire il concept dal sito.
- **Ragazzi 15-25 anni**, nativi digitali, il target del prodotto: il sito deve sembrare il sito vero di un prodotto per loro, da telefono prima che da computer. Mindset: conformismo e rapidità; rifiutano strumenti rigidi e cercano strumenti espressivi.

Confermato dall'utente: il sito serve a entrambi, «esame + target».

## Product Purpose

VERA è un dispositivo speculativo che rieduca all'allineamento tra intenzione fisiologica e linguaggio. Lo si tiene in mano mentre si registra un vocale: legge dai polpastrelli battito, sudorazione, pressione e tremori, e li manda insieme alla voce. Purpose: restituire autenticità e trasparenza ai rapporti umani. Il sito presenta il dispositivo, la sua campagna e un negozio, e ha successo quando chi lo visita capisce il concept e vorrebbe sceglierne il colore.

## Positioning

«Garante di onestà digitale», creato da una startup italiana di Affective Computing (finzione di progetto). Pay-off: «Non per dire, ma per davvero». È l'unico prodotto che confronta ciò che dici con ciò che il tuo corpo sente mentre lo dici, con un'interazione corporea: la rotella fisica per scegliere i contatti e gli incavi obbligatori per le dita.

## Operating Context

- Si usa durante la registrazione di un messaggio vocale; il destinatario vede sullo schermo tondo se parole e corpo coincidono.
- Si sceglie in 4 colori traslucidi; si personalizza con charm in gomma con faccine e frasi.
- La comunicazione vive nei «luoghi di attesa» (metro, fermate, stazioni, centri commerciali) e sui social (@vera.for.real).

## Capabilities and Constraints

- **Negozio simulato** (confermato): carrello, checkout e pagamento sembrano veri, ma nessun ordine parte e non si chiedono mai i dati della carta; il sito lo dice.
- Prezzi: dispositivo 149,99 €, charm 20 € l’uno, spedizione standard gratuita (decisi da Jacopo il 28/11/2026; nel sito originale erano 109,90 € e 19,90 €).
- Pagine richieste: home, negozio, 4 schede prodotto (azzurro, fucsia, giallo, lime), charm, configuratore, come funziona, chi siamo, carrello, checkout, pagamento, aiuto, contatti, privacy, termini, cookie, 404. La pagina campagna è stata tolta da Jacopo il 28/11/2026 (`/campagna` rimanda alla home).
- Componenti del dispositivo: schermo tondo e interfaccia, rotella/tasto di selezione, pulsante touch per registrare, microfono, speaker, accelerometro MPU6050, motore di vibrazione, sensori di sudorazione GSR/EDA, sensore battito MAX30102.
- Il modello 3D vero deve seguire il cursore e restare interattivo anche con il movimento ridotto.
- **Immagini generate:** solo fondi e ambienti senza il dispositivo, con Figma `generate_image` (decisione del 26/11/2026).
- **Da decidere:** fonti dei dati percentuali della campagna di lancio.

## Brand Commitments

- Nome: VERA (Verifica Emotiva di Risonanza e Autenticità). Pay-off: «Non per dire, ma per davvero».
- Testi ufficiali da usare così come sono: `../VERA_libreria/06_testi/testi.md` (what if, purpose, vision, mission, valori, campagne).
- Asset solo dalla libreria `../VERA_libreria/` e dalle fonti Figma del gruppo; logo e virgolette in `../VERA_libreria/01_brand/logo/`.
- Voce: diretta, leggera, un po' ironica, come la campagna; in italiano.
- Riferimento per la struttura della home: il video «HUSH» in `../VERA_libreria/07_riferimenti/video-riferimento/` (vincolo dell'utente; le scelte visive sono in DESIGN.md).

## Evidence on Hand

- Render scontornati del dispositivo in 4 colori e 4 viste, esploso: `../VERA_libreria/02_prodotto/render-scontornati/`.
- Modello 3D: `../VERA_libreria/02_prodotto/modello-3d/ricostruito/vera.glb`.
- Charm (8): `../VERA_libreria/03_charm/`. Ritratti della copertina (8) e persone scontornate della campagna Spoiler: `../VERA_libreria/04_persone/`.
- Campagne (lancio nei luoghi di attesa, Spoiler, «ti direi che…»): `../VERA_libreria/05_campagna/`.
- **Assenti, da non inventare:** recensioni, testimonianze, clienti, numeri di vendita, premi, fonti dei dati della campagna di lancio.

## Product Principles

1. Il corpo non mente: ogni pagina mette in relazione ciò che si dice con ciò che si sente.
2. Il prodotto è il protagonista: il dispositivo vero (3D e render) si vede grande, mai sostituito da disegni.
3. Il sito parla come l'azienda VERA (Jacopo, 24/12/2026): il laboratorio è solo un accenno nel piè di pagina e nelle pagine legali. Che il negozio è dimostrativo si dice in breve nel checkout, nel pagamento e nella conferma.
4. Ironia del quotidiano, non accusa: le piccole bugie di tutti i giorni si raccontano con leggerezza.

## Accessibility & Inclusion

- L'utente principale lavora con le animazioni di sistema disattivate: il movimento ridotto spegne solo ciò che si muove da solo, le interazioni guidate restano.
- Pagine in italiano, leggibili da telefono; contrasto del testo sufficiente anche sui colori del brand (le coppie colore dei manifesti solo per testo grande).
