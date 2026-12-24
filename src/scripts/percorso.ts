/**
 * Pagina «Il percorso»: dispositivo che gira, superfici da trascinare, «tieni premuto», macchina del tempo,
 * nascita del logo e quattro colori legati allo scorrimento, prova dello schermo.
 * Movimento ridotto: si ferma solo ciò che si muove da solo; ciò che guida l'utente resta. La nascita del logo diventa un elenco di figure ferme.
 */
const radice = document.querySelector<HTMLElement>('.percorso')!;
const $ = <T extends Element = HTMLElement>(s: string, da: ParentNode = radice) => da.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string) => [...radice.querySelectorAll<T>(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const scorri = (sotto: boolean): ScrollBehavior => (calmo || !sotto ? 'instant' : 'smooth');
const limita = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const dolce = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

// ---- giro del dispositivo: 40 fotogrammi per colore ----
const FOTOGRAMMI = 40;
const giri: Record<string, HTMLImageElement[]> = {};
function carica(colore: string) {
  return (giri[colore] ??= Array.from({ length: FOTOGRAMMI }, (_, i) => {
    const m = new Image();
    m.src = `/percorso/giro/${colore}-${String(i).padStart(2, '0')}.webp`;
    return m;
  }));
}
function mostra(img: HTMLImageElement, colore: string, passo: number) {
  const i = ((Math.round(passo) % FOTOGRAMMI) + FOTOGRAMMI) % FOTOGRAMMI;
  const m = carica(colore)[i];
  if (m.complete && m.naturalWidth && img.src !== m.src) img.src = m.src;
}

// ---- apertura: anelli e dispositivo che si trascina ----
{
  const apertura = $('[data-pc-apertura]');
  const tela = $<HTMLCanvasElement>('canvas', apertura);
  const cx = tela.getContext('2d')!;
  const img = $<HTMLImageElement>('.pc-giro', apertura);
  let fermo = calmo, tempo = 0; // col movimento ridotto parte fermo, ma si può avviare
  let angolo = -7, velocita = 0, presa: number | null = null, visibile = false, prima = 0, raf = 0;

  const anelli = (t: number) => {
    const d = Math.min(2, devicePixelRatio || 1), w = apertura.clientWidth, h = apertura.clientHeight;
    if (tela.width !== Math.round(w * d) || tela.height !== Math.round(h * d)) { tela.width = Math.round(w * d); tela.height = Math.round(h * d); }
    cx.setTransform(d, 0, 0, d, 0, 0);
    cx.clearRect(0, 0, w, h);
    cx.strokeStyle = '#fff';
    const p = Math.max(w, h) / 14, cy = img.offsetTop + img.offsetHeight / 2; // gli anelli partono dal dispositivo
    cx.lineWidth = p * 0.27;
    for (let i = 0; i < 18; i++) { cx.beginPath(); cx.arc(w / 2, cy, ((i + t) % 18) * p * 0.62 + 4, 0, 7); cx.stroke(); }
  };
  const passo = (t: number) => {
    const dt = Math.min(50, t - prima); prima = t;
    if (presa === null) { angolo += dt * (fermo ? 0 : 0.0045) + velocita * dt; velocita *= 0.94; }
    mostra(img, 'giallo', angolo);
    if (!fermo) tempo += dt;
    anelli((tempo / 900) % 18);
    raf = visibile ? requestAnimationFrame(passo) : 0;
  };
  // fuori dallo schermo non si disegna niente
  new IntersectionObserver((e) => { visibile = e[0].isIntersecting; if (visibile && !raf) raf = requestAnimationFrame(passo); }).observe(apertura);

  apertura.addEventListener('pointerdown', (e) => { if (!(e.target as Element).closest('a, button')) presa = e.clientX; });
  addEventListener('pointermove', (e) => {
    if (presa === null) return;
    const d = e.clientX - presa;
    angolo += d / 14; velocita = d / 560; presa = e.clientX;
  });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { presa = null; });

  const comando = $('[data-pc-comando]', apertura);
  const segna = () => { comando.dataset.inCorso = String(!fermo); comando.setAttribute('aria-label', fermo ? 'Avvia l’animazione' : 'Ferma l’animazione'); };
  comando.addEventListener('click', () => { fermo = !fermo; velocita = 0; segna(); });
  segna();
  // «Guarda il film» porta al film e lo avvia
  $('[data-pc-film]', apertura).addEventListener('click', (e) => {
    e.preventDefault();
    const film = $<HTMLVideoElement>('#film video');
    film.scrollIntoView({ block: 'start', behavior: 'instant' }); // il video intero, non solo il titolo
    film.focus({ preventScroll: true });
    film.play().catch(() => {});
  });
}

// ---- indice: segna la sezione in cui si è ----
{
  const barra = $('.pc-indice ul'), voci = $$<HTMLAnchorElement>('.pc-indice a');
  const sezioni = voci.map((a) => $(a.hash));
  let attuale = -2, attesa = 0;
  const segna = () => {
    attesa = 0;
    const soglia = innerHeight * 0.4;
    let i = -1;
    sezioni.forEach((s, k) => { if (s.getBoundingClientRect().top <= soglia) i = k; });
    if (i === attuale) return;
    attuale = i;
    voci.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    const a = voci[i];
    if (a) barra.scrollTo({ left: a.offsetLeft - (barra.clientWidth - a.offsetWidth) / 2, behavior: scorri(true) });
  };
  addEventListener('scroll', () => { attesa ||= requestAnimationFrame(segna); }, { passive: true });
  segna();
}

// ---- superfici da trascinare col mouse (dito e rotella scorrono già da soli) ----
$$('.pc-scorri').forEach((s) => {
  let q: [number, number, number, number] | null = null;
  s.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') q = [e.clientX, e.clientY, s.scrollLeft, s.scrollTop]; });
  addEventListener('pointermove', (e) => { if (q) { s.scrollLeft = q[2] - e.clientX + q[0]; s.scrollTop = q[3] - e.clientY + q[1]; } });
  addEventListener('pointerup', () => { q = null; });
});
{
  const board = $('.pc-board');
  const centra = (x: number, y: number, behavior: ScrollBehavior) => board.scrollTo({ left: x - board.clientWidth / 2, top: y - board.clientHeight / 2, behavior });
  centra(1330, 800, 'instant');
  $$('[data-pc-vai]').forEach((b) => b.addEventListener('click', () => {
    const p = $(`#pc-${b.dataset.pcVai}`);
    centra(p.offsetLeft + p.offsetWidth / 2, p.offsetTop + p.offsetHeight / 2, scorri(true));
  }));
  // le frecce su e giù spostano la bacheca anche dove in verticale non scorre da sola
  $$('.pc-scorri').forEach((s) => s.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    const prima = s.scrollTop;
    s.scrollTop += e.key === 'ArrowDown' ? 80 : -80;
    if (s.scrollTop !== prima) e.preventDefault();
  }));
}

// ---- tieni premuto: 1,1 secondi, come sul dispositivo; un altro tocco richiude.
// Chi non riesce a tenere premuto: due tocchi brevi aprono lo stesso; da tastiera e lettori di schermo basta una volta ----
$$('.pc-prova').forEach((s) => {
  const b = $<HTMLButtonElement>('.pc-tieni', s), nero = $('.pc-nero', s), testo = $('span', b), oltre = $('.sr', b);
  let tocco = 0, provato = false;
  let p = 0, premuto = false, aperta = false, raf = 0, prima = 0;
  const disegna = () => {
    b.style.setProperty('--p', String(aperta ? 0 : p));
    nero.style.clipPath = `circle(${dolce(p) * 150}vmax at 50% calc(100% - 70px))`;
    testo.textContent = aperta ? 'Torna indietro' : premuto && p > 0.02 ? 'Davvero davvero?' : provato ? 'O tocca ancora' : 'Tieni premuto';
    oltre.textContent = aperta ? '' : ': la nota della revisione';
    s.classList.toggle('is-aperta', aperta);
    nero.setAttribute('aria-hidden', String(!aperta));
    b.setAttribute('aria-expanded', String(aperta));
  };
  const passo = (t: number) => {
    if (aperta) { raf = 0; return; }
    const d = limita(t - prima, 0, 120); prima = t; // anche a pochi fotogrammi al secondo resta circa 1,1 secondi
    p = limita(p + (premuto ? d / 1100 : -d / 350));
    if (premuto && p >= 1) { navigator.vibrate?.(40); apri(); raf = 0; return; }
    disegna();
    raf = premuto || p > 0 ? requestAnimationFrame(passo) : 0;
  };
  const avvia = () => { if (!raf) { prima = performance.now(); raf = requestAnimationFrame(passo); } };
  const apri = () => { aperta = true; premuto = false; provato = false; p = 1; disegna(); };
  const chiudi = () => { aperta = false; provato = false; avvia(); };
  const giu = () => { tocco = performance.now(); if (aperta) chiudi(); else { premuto = true; avvia(); } };
  const su = () => {
    if (!premuto) return;
    premuto = false;
    if (performance.now() - tocco > 500) return; // ha tenuto premuto e poi lasciato: ci riprova
    if (provato) apri(); else provato = true;
  };
  b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); giu(); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) b.addEventListener(n, su);
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  b.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) { if (aperta) { aperta = false; p = 0; disegna(); } else apri(); } } });
  b.addEventListener('keyup', (e) => { if (e.key === ' ') e.preventDefault(); }); // Firefox farebbe anche un clic
  // clic senza pressione (lettori di schermo): apre e chiude subito
  b.addEventListener('click', (e) => { if (e.detail === 0 && !premuto && !raf) { aperta = !aperta; p = aperta ? 1 : 0; disegna(); } });
});

// ---- macchina del tempo ----
type Passo = { quando: string; cosa: string; img?: string; frase?: string; colore?: string };
const foto = (cartella: string, righe: [string, string, string][]): Passo[] => righe.map(([quando, cosa, f]) => ({ quando, cosa, img: `/percorso/${cartella}/${f}.jpg` }));
const TEMPO: Passo[][] = [
  foto('img', [
    ['6.10', 'Quattro posti per le dita', 'foglio'], ['6.10', 'La cover di un telefono', 'cover'], ['16.10', 'La cover diventa scura', 'nera'],
    ['20.10', 'Un «pager» portatile', 'pager'], ['23.10', 'Una tromba', 'tromba'], ['27.10', 'Trasparente, nel palmo', 'fumo2'],
    ['30.10', 'Un orecchio di creta', 'creta1'], ['3.11', 'Appeso ai jeans', 'jeans'], ['6.11', 'Lucido, viola', 'viola'], ['6.11', 'In cinque colori', 'gocce'],
    ['Nov.', 'Il primo prototipo stampato', 'stampa'], ['Nov.', 'Trasparente, in blister', 'blister'], ['Dic.', 'Con il charm', 'f07'],
  ]),
  foto('logo', [
    ['20.10', 'Verde', 'verde'], ['27.10', 'Sfumato', 'sfumato'], ['3.11', 'Arancio', 'arancio'], ['6.11', 'Azzurro', 'azzurro'], ['6.11', 'Viola', 'viola'],
    ['6.11', 'Con le stelle', 'palloncino'], ['6.11', 'Graffiti', 'graffiti'], ['6.11', 'Gelatina', 'gelatina'], ['10.11', 'Tra virgolette', 'virg2'], ['10.11', 'Pieno e a pixel', 'pixel'],
  ]),
  [
    { quando: '29.9', cosa: '', frase: 'E se le parole che usi avessero un costo?', colore: 'giallo' },
    { quando: '6.10', cosa: '', frase: 'E se non fosse più possibile mentire?', colore: 'azzurro' },
    { quando: '9.10', cosa: '', frase: 'E se potessi scrivere solo ciò che pensi davvero?', colore: 'fucsia' },
    { quando: '9.10', cosa: '', frase: 'E se potessi vedere l’intenzione dietro ogni messaggio che ricevi?', colore: 'lime' },
    { quando: '9.10', cosa: '', frase: 'E se potessi verificare l’onestà emotiva di ogni messaggio che ricevi?', colore: 'azzurro' },
    { quando: '30.10', cosa: 'La domanda che è rimasta', frase: 'E se si potesse conoscere la reale intenzione dietro ogni messaggio?', colore: 'giallo' },
  ],
  foto('img', [
    ['Nov.', 'Termografica, pixel, colori', 'c1'], ['Nov.', 'Campagna «Spoiler»', 'c2'], ['Nov.', 'Campagna «Davvero davvero?»', 'c3'], ['Dic.', 'Luoghi di attesa', 'f53'],
  ]),
  foto('img', [
    ['25.11', 'Il primo giorno del nuovo sito', 'e1'], ['26.11', 'Entra il pay-off', 'e2'], ['26.11', 'Attorno al dispositivo', 'e3'], ['28.11', 'Il pay-off prende la pagina', 'e5'],
    ['5.12', 'La home di oggi', 'e6'], ['5.12', 'Il negozio', 'e7'], ['5.12', 'Come funziona', 'e8'], ['5.12', 'Il configuratore', 'e9'],
  ]),
];
{
  const cursore = $<HTMLInputElement>('#pc-tempo'), quadro = $('.pc-quadro'), schede = $$('.pc-schede button');
  let scheda = 0;
  const disegna = () => {
    const r = TEMPO[scheda][Number(cursore.value)];
    $('.pc-quando').textContent = r.quando;
    $('.pc-cosa').textContent = r.cosa;
    const n = Number(cursore.value), ultimo = TEMPO[scheda].length - 1;
    conto.textContent = `${n + 1} di ${ultimo + 1}`;
    passi.forEach((b) => b.setAttribute('aria-disabled', String(b.dataset.pcPasso === '1' ? n === ultimo : n === 0)));
    cursore.setAttribute('aria-valuetext', `${r.quando} ${r.frase ?? r.cosa}`);
    quadro.style.background = r.colore ? `var(--${r.colore})` : '';
    if (r.frase) { const p = document.createElement('p'); p.textContent = r.frase; quadro.replaceChildren(p); }
    else { const m = new Image(); m.src = r.img!; m.alt = r.cosa; quadro.replaceChildren(m); }
  };
  const passi = $$('[data-pc-passo]'), conto = $('.pc-conto');
  const scegli = (i: number) => {
    scheda = i;
    TEMPO[i].forEach((r) => { if (r.img) new Image().src = r.img; }); // solo la scheda aperta, così il cursore non aspetta
    schede.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    cursore.max = String(TEMPO[i].length - 1); cursore.value = '0';
    disegna();
  };
  schede.forEach((b, i) => b.addEventListener('click', () => scegli(i)));
  cursore.addEventListener('input', disegna);
  passi.forEach((b) => b.addEventListener('click', () => { cursore.value = String(Number(cursore.value) + Number(b.dataset.pcPasso)); disegna(); }));
  // le immagini partono poco prima che la sezione arrivi, così il cursore non aspetta
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return;
    o.disconnect(); scegli(0);
  }, { rootMargin: '800px' }).observe(quadro);
}

// ---- nascita del logo: lo scorrimento sceglie il passaggio, il CSS fa ruotare i segni ----
{
  const sezione = $('.pc-logo'), dentro = $('.pc-logo-dentro', sezione), scena = $('.pc-scena', sezione), voce = $('.pc-scena-voce', sezione);
  const voci = $$('.pc-nascita figcaption').map((f) => f.textContent ?? '');
  const segni = $$<SVGGElement>('.pc-segno').map((el) => ({
    el, giri: el.dataset.giri!.split(',').map(Number), sposta: Number(el.dataset.sposta), nelPrimo: el.dataset.solo !== 'no',
  }));
  let vicina = false, attuale = -1;
  const mostraPasso = (k: number) => {
    if (k === attuale) return;
    attuale = k;
    scena.dataset.passo = String(k);
    voce.textContent = voci[k];
    segni.forEach(({ el, giri, sposta, nelPrimo }) => {
      el.style.transform = `translateX(${k === 0 ? sposta : 0}px) rotate(${giri[Math.min(k, giri.length - 1)]}deg)`;
      el.style.opacity = k === 6 || (k === 0 && !nelPrimo) ? '0' : '1'; // nella costruzione le lettere sono già nel disegno
    });
  };
  const disegna = () => {
    if (!vicina || !sezione.classList.contains('is-scena')) return;
    const r = sezione.getBoundingClientRect(), d = dentro.getBoundingClientRect();
    const u = limita((d.top - r.top) / Math.max(1, r.height - d.height));
    mostraPasso(Math.min(voci.length - 1, Math.floor(u * voci.length)));
  };
  // su schermi molto bassi (telefono in orizzontale) la scena non ci sta: restano le figure ferme
  const adatto = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 480px)');
  const accendi = () => { sezione.classList.toggle('is-scena', adatto.matches); disegna(); };
  mostraPasso(0);
  accendi();
  adatto.addEventListener('change', accendi);
  new IntersectionObserver((e) => { vicina = e[0].isIntersecting; disegna(); }).observe(sezione);
  addEventListener('scroll', disegna, { passive: true });
}

// ---- schermo: le frasi dei quattro sensori e la corrispondenza ----
{
  const disco = $('.pc-disco');
  const intenzione = $<HTMLInputElement>('#pc-intenzione'), stato = $<HTMLInputElement>('#pc-stato');
  const colora = (c: string) => disco.style.setProperty('--c', `var(--${c})`);
  const sposta = (...x: number[]) => x.map((n) => ({ transform: `translateX(${n}px)` }));
  const FRASI: [string, string, Keyframe[], number][] = [
    ['Che presa! Mica scappo', 'lime', [{ transform: 'scale(0.94)' }, { transform: 'none' }], 300],
    ['Hai le dita sudate o sta piovendo?', 'azzurro', [{ transform: 'scale(0.94)' }, { transform: 'none' }], 300],
    ['Che succede, terremoto?', 'giallo', sposta(0, -14, 14, -10, 10, 0), 450],
    ['Bro, respira', 'fucsia', [1, 1.07, 1, 1.04, 1].map((n) => ({ transform: `scale(${n})` })), 800],
  ];
  $$('.pc-sensori button').forEach((b, i) => b.addEventListener('click', () => {
    const [frase, colore, mossa, duration] = FRASI[i];
    disco.textContent = frase; colora(colore);
    if (!calmo) disco.animate(mossa, { duration, easing: 'ease-out' });
  }));
  const confronta = () => {
    const c = 100 - Math.abs(Number(intenzione.value) - Number(stato.value));
    disco.innerHTML = `<span>${c}%</span><small>corrispondenza</small>`;
    colora(c > 74 ? 'lime' : c > 49 ? 'giallo' : 'fucsia');
  };
  intenzione.addEventListener('input', confronta);
  stato.addEventListener('input', confronta);
}

// ---- quattro colori: due giri in tutto, guidati dallo scorrimento ----
{
  const sezione = $('.pc-colori'), fondo = $('div', sezione), img = $<HTMLImageElement>('img', sezione);
  const COPPIE = [['lime', 'fucsia'], ['azzurro', 'giallo'], ['fucsia', 'lime'], ['giallo', 'azzurro']];
  let vicina = false;
  // un colore alla volta, più il successivo: 160 fotogrammi insieme pesavano sul telefono
  const pronti = new Set<string>();
  const prepara = (k: number) => {
    const c = COPPIE[k]?.[0];
    if (!c || pronti.has(c)) return;
    pronti.add(c); carica(c).forEach((m) => m.addEventListener('load', disegna, { once: true }));
  };
  const disegna = () => {
    if (!vicina) return;
    const r = sezione.getBoundingClientRect();
    const u = limita(-r.top / Math.max(1, r.height - innerHeight)), k = Math.min(3, Math.floor(u * 4));
    fondo.style.background = `var(--${COPPIE[k][1]})`;
    prepara(k); prepara(k + 1);
    mostra(img, COPPIE[k][0], u * 80);
  };
  new IntersectionObserver((e) => {
    vicina = e[0].isIntersecting;
    disegna();
  }, { rootMargin: '1200px' }).observe(sezione);
  addEventListener('scroll', disegna, { passive: true });
}
