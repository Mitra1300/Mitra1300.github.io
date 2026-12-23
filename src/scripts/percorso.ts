/**
 * Pagina «Il percorso»: dispositivo che gira, superfici da trascinare, «tieni premuto», macchina del tempo,
 * logo che si compone, prova dello schermo e quattro colori legati allo scorrimento.
 * Movimento ridotto: si ferma solo ciò che si muove da solo; ciò che guida l'utente resta.
 */
const radice = document.querySelector<HTMLElement>('.percorso')!;
const $ = <T extends Element = HTMLElement>(s: string, da: ParentNode = radice) => da.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string) => [...radice.querySelectorAll<T>(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    if (presa === null) { angolo += dt * (calmo ? 0 : 0.0045) + velocita * dt; velocita *= 0.94; }
    mostra(img, 'giallo', angolo);
    anelli(calmo ? 0 : (t / 900) % 18);
    raf = visibile ? requestAnimationFrame(passo) : 0;
  };
  // fuori dallo schermo non si disegna niente
  new IntersectionObserver((e) => { visibile = e[0].isIntersecting; if (visibile && !raf) raf = requestAnimationFrame(passo); }).observe(apertura);

  apertura.addEventListener('pointerdown', (e) => { if (!(e.target as Element).closest('a')) presa = e.clientX; });
  addEventListener('pointermove', (e) => {
    if (presa === null) return;
    const d = e.clientX - presa;
    angolo += d / 14; velocita = d / 560; presa = e.clientX;
  });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { presa = null; });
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
    centra(p.offsetLeft + p.offsetWidth / 2, p.offsetTop + p.offsetHeight / 2, calmo ? 'instant' : 'smooth');
  }));
}

// ---- tieni premuto: 1,1 secondi, come sul dispositivo; un altro tocco richiude ----
$$('.pc-prova').forEach((s) => {
  const b = $<HTMLButtonElement>('.pc-tieni', s), nero = $('.pc-nero', s), testo = $('span', b);
  let p = 0, premuto = false, aperta = false, raf = 0, prima = 0;
  const disegna = () => {
    b.style.setProperty('--p', String(aperta ? 0 : p));
    nero.style.clipPath = `circle(${dolce(p) * 150}vmax at 50% calc(100% - 70px))`;
    testo.textContent = aperta ? 'Torna indietro' : p > 0.02 ? 'Davvero davvero?' : 'Tieni premuto';
    s.classList.toggle('is-aperta', aperta);
    nero.setAttribute('aria-hidden', String(!aperta));
    b.setAttribute('aria-expanded', String(aperta));
    b.setAttribute('aria-label', aperta ? 'Torna indietro' : 'Davvero davvero? Mostra la nota della revisione');
  };
  const passo = (t: number) => {
    const d = limita(t - prima, 0, 40); prima = t;
    p = limita(p + (premuto ? d / 1100 : -d / 350));
    if (premuto && p >= 1) { aperta = true; premuto = false; navigator.vibrate?.(40); disegna(); raf = 0; return; }
    disegna();
    raf = premuto || p > 0 ? requestAnimationFrame(passo) : 0;
  };
  const avvia = () => { if (!raf) { prima = performance.now(); raf = requestAnimationFrame(passo); } };
  const giu = () => { if (aperta) aperta = false; else premuto = true; avvia(); };
  const su = () => { premuto = false; };
  b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); giu(); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) b.addEventListener(n, su);
  b.addEventListener('contextmenu', (e) => e.preventDefault());
  b.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) giu(); } });
  b.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') su(); });
  // clic senza pressione (lettori di schermo): apre e chiude subito
  b.addEventListener('click', (e) => { if (e.detail === 0 && !premuto && !raf) { aperta = !aperta; p = aperta ? 1 : 0; disegna(); } });
});

// ---- macchina del tempo ----
type Passo = { quando: string; cosa: string; img?: string; frase?: string; colore?: string };
const foto = (cartella: string, righe: [string, string, string][]): Passo[] => righe.map(([quando, cosa, f]) => ({ quando, cosa, img: `/percorso/${cartella}/${f}.jpg` }));
const TEMPO: Passo[][] = [
  foto('img', [
    ['6.10', 'Quattro posti per le dita', 'foglio'], ['6.10', 'La cover di un telefono', 'cover'], ['16.10', 'La cover diventa scura', 'nera'],
    ['20.10', 'Un «pager» portatile', 'pager'], ['23.10', 'Una tromba che ascolta', 'tromba'], ['27.10', 'Trasparente, nel palmo', 'fumo2'],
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
    cursore.setAttribute('aria-valuetext', `${r.quando} ${r.frase ?? r.cosa}`);
    quadro.style.background = r.colore ? `var(--${r.colore})` : '';
    if (r.frase) { const p = document.createElement('p'); p.textContent = r.frase; quadro.replaceChildren(p); }
    else { const m = new Image(); m.src = r.img!; m.alt = r.cosa; quadro.replaceChildren(m); }
  };
  const scegli = (i: number) => {
    scheda = i;
    schede.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    cursore.max = String(TEMPO[i].length - 1); cursore.value = '0';
    disegna();
  };
  schede.forEach((b, i) => b.addEventListener('click', () => scegli(i)));
  cursore.addEventListener('input', disegna);
  // le immagini partono poco prima che la sezione arrivi, così il cursore non aspetta
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return;
    o.disconnect(); scegli(0);
    TEMPO.flat().forEach((r) => { if (r.img) new Image().src = r.img; });
  }, { rootMargin: '800px' }).observe(quadro);
}

// ---- logo: una virgoletta si gira e diventa la «a», poi entrano «v» e «r» ----
{
  const cursore = $<HTMLInputElement>('#pc-logo');
  const [v, e, r, a] = ['v', 'e', 'r', 'a'].map((l) => $<SVGElement>(`[data-l='${l}']`));
  const X = 1688.8, Y = 535; // centro della «e», attorno a cui gira
  const disegna = () => {
    const u = Number(cursore.value) / 1000, gira = dolce(limita((u - 0.08) / 0.37)), entra = dolce(limita((u - 0.5) / 0.45));
    e.setAttribute('transform', `translate(${(1 - entra) * -20} 0)`);
    a.setAttribute('transform', `translate(${1140 + (2286.4 - 1140) * entra} 0) rotate(${gira * 180} ${X} ${Y})`);
    v.setAttribute('transform', `translate(${(1 - entra) * -1700} 0)`);
    r.setAttribute('transform', `translate(0 ${(1 - entra) * 1500})`);
    v.style.opacity = r.style.opacity = String(entra);
    $('.pc-logo-testo').textContent = u < 0.08 ? 'Due virgolette.' : u < 0.5 ? 'Una si gira.' : u < 0.95 ? 'Entrano le altre lettere.' : 'Non per dire, ma per davvero';
  };
  cursore.addEventListener('input', disegna);
  disegna();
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
  const disegna = () => {
    if (!vicina) return;
    const r = sezione.getBoundingClientRect();
    const u = limita(-r.top / Math.max(1, r.height - innerHeight)), k = Math.min(3, Math.floor(u * 4));
    fondo.style.background = `var(--${COPPIE[k][1]})`;
    mostra(img, COPPIE[k][0], u * 80);
  };
  new IntersectionObserver((e) => {
    vicina = e[0].isIntersecting;
    if (vicina) { COPPIE.forEach(([c]) => carica(c).forEach((m) => m.addEventListener('load', disegna, { once: true }))); disegna(); }
  }, { rootMargin: '1200px' }).observe(sezione);
  addEventListener('scroll', disegna, { passive: true });
}
