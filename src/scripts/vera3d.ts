/**
 * Visore 3D di VERA: il modello v05 (gusci, rotella, interno, schermo) che segue il cursore.
 *
 * Regole (LEZIONI.md):
 * - il modello segue il cursore su tutta la zona indicata, con una molla, anche con il movimento ridotto
 *   (è un movimento guidato dall'utente);
 * - col movimento ridotto si spengono solo i movimenti automatici: fluttuazione e animazione dello schermo;
 * - al tocco si trascina in orizzontale, con inerzia; lo scorrimento verticale della pagina resta libero;
 * - fuori schermo o con la scheda nascosta non disegna nulla.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const COLORI = {
  azzurro: '#009ADE',
  fucsia: '#F82DBB',
  giallo: '#FFEE00',
  lime: '#9AF51B',
} as const;
export type NomeColore = keyof typeof COLORI;

export interface OpzioniVisore {
  /** Elemento che contiene il canvas */
  contenitore: HTMLElement;
  /** Zona in cui il cursore muove il modello (di solito l'intera hero) */
  zona?: HTMLElement;
  colore?: NomeColore;
  /** Percorso del modello */
  modello?: string;
  /** Rotazione di riposo in radianti (positivo = gira verso destra) */
  riposo?: { x: number; y: number };
  onPronto?: () => void;
  onErrore?: (e: unknown) => void;
}

export interface Visore {
  impostaColore(nome: NomeColore): void;
  /** Gira il modello attorno all'asse verticale fino all'angolo dato (radianti), con la stessa molla del cursore (cursore di rotazione) */
  impostaGiro(radianti: number): void;
  stato(): { inclinazione: { x: number; y: number }; rotazione: { x: number; y: number } };
  distruggi(): void;
}

const ridotto = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function creaVisore(o: OpzioniVisore): Visore {
  const { contenitore } = o;
  const zona = o.zona ?? contenitore;
  const riposo = o.riposo ?? { x: 0.08, y: -0.42 };

  // --- scena -------------------------------------------------------------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // nessuna mappatura dei toni: i quattro colori del brand devono restare quelli della palette
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.touchAction = 'pan-y';
  contenitore.prepend(renderer.domElement);

  const scena = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scena.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scena.environmentIntensity = 0.75;
  const luce = new THREE.DirectionalLight(0xffffff, 1.3);
  luce.position.set(0.3, 0.5, 0.6);
  scena.add(luce);
  const controluce = new THREE.DirectionalLight(0xffffff, 0.9);
  controluce.position.set(-0.4, 0.2, -0.5);
  scena.add(controluce);

  const camera = new THREE.PerspectiveCamera(22, 1, 0.01, 10);
  const perno = new THREE.Group(); // ruota con il cursore
  const fluttua = new THREE.Group(); // fluttuazione lenta
  perno.add(fluttua);
  scena.add(perno);

  // --- materiali ---------------------------------------------------------
  const colore = new THREE.Color(COLORI[o.colore ?? 'azzurro']);
  const coloreTarget = colore.clone();
  const guscio = new THREE.MeshPhysicalMaterial({
    color: colore,
    // scocca traslucida (28/11/2026, richiesta di Jacopo, come nella slide 35 «Interfaccia»): plastica colorata trasparente
    // che lascia vedere la scheda dentro; la luce che attraversa lo spessore si colora, così il colore resta saturo
    transmission: 0.9,
    thickness: 0.006,
    ior: 1.46,
    roughness: 0.2,
    metalness: 0,
    attenuationColor: colore,
    attenuationDistance: 0.06,
    clearcoat: 0.7,
    clearcoatRoughness: 0.14,
  });
  // l'interno (circuito, batteria, cavi) e la rotella arrivano dal modello v05; il circuito ha il colore della scocca, più scuro
  const circuiti: THREE.MeshStandardMaterial[] = [];
  const tingiCircuiti = () => circuiti.forEach((m) => m.color.copy(colore).multiplyScalar(0.45));
  const vetro = new THREE.MeshPhysicalMaterial({ color: 0x050506, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 });

  // schermata «in ascolto» (dalla libreria del brand)
  const fotogrammi: THREE.Texture[] = [];
  const caricaImg = new THREE.TextureLoader();
  for (let i = 0; i < 8; i++) {
    const t = caricaImg.load(`/img/interfaccia/ui-ascolto-${i}.png`);
    t.colorSpace = THREE.SRGBColorSpace;
    fotogrammi.push(t);
  }
  // opaca (non transparent): con la scocca trasparente una schermata semitrasparente finiva coperta dal guscio e appariva bianca
  const schermata = new THREE.MeshBasicMaterial({ map: fotogrammi[0], transparent: false, toneMapped: false });

  // --- modello -----------------------------------------------------------
  // decoder Draco: quello che three.js porta con sé (il bundler lo include con un nome con impronta, in _astro/).
  // Tolta la copia in public/draco (sito compilato da 9,3 a 8,5 MB). Il bundler copia comunque due varianti del
  // decoder (base e gltf, circa 1 MB in tutto) perché DRACOLoader le dichiara entrambe; a ogni visita se ne scarica una sola.
  const draco = new DRACOLoader();
  const loader = new GLTFLoader().setDRACOLoader(draco);
  let pronto = false;
  loader.load(
    o.modello ?? '/models/vera-v05.glb',
    (gltf) => {
      const radice = gltf.scene;
      radice.traverse((n) => {
        if (!(n as THREE.Mesh).isMesh) return;
        const m = n as THREE.Mesh;
        if (m.name.startsWith('guscio')) m.material = guscio;
        else if ((m.material as THREE.Material).name.startsWith('VERA_int_circuito')) circuiti.push(m.material as THREE.MeshStandardMaterial);
        else if (m.name.startsWith('schermo')) {
          m.material = vetro;
          // la schermata sta appena davanti al disco, grande quanto il foro
          const box = new THREE.Box3().setFromObject(m);
          const r = (box.max.x - box.min.x) / 2 - 0.0009;
          const c = box.getCenter(new THREE.Vector3());
          const piano = new THREE.Mesh(new THREE.CircleGeometry(r, 96), schermata);
          piano.position.set(c.x, c.y, box.max.z + 0.0012); // davanti al guscio trasparente
          radice.add(piano);
        }
      });
      tingiCircuiti();
      // centro il modello nel perno
      const box = new THREE.Box3().setFromObject(radice);
      radice.position.sub(box.getCenter(new THREE.Vector3()));
      fluttua.add(radice);
      altezzaModello = box.max.y - box.min.y;
      larghezzaModello = box.max.x - box.min.x;
      inquadra();
      pronto = true;
      contenitore.classList.add('is-ready');
      o.onPronto?.();
      avvia();
    },
    undefined,
    (e) => {
      contenitore.classList.add('is-error');
      o.onErrore?.(e);
    },
  );

  // --- misure ------------------------------------------------------------
  let altezzaModello = 0.127, larghezzaModello = 0.08;
  function inquadra() {
    const w = contenitore.clientWidth, h = contenitore.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // il modello occupa circa l'80% dell'altezza (o della larghezza, se lo spazio è stretto)
    const f = (camera.fov * Math.PI) / 180;
    const distH = (altezzaModello / 0.8) / 2 / Math.tan(f / 2);
    const distW = (larghezzaModello / 0.85) / 2 / Math.tan(f / 2) / camera.aspect;
    camera.position.set(0, 0, Math.max(distH, distW));
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(() => { inquadra(); disegna(); });
  ro.observe(contenitore);

  // --- input: cursore (molla) e tocco (trascinamento con inerzia) --------
  const bersaglio = { x: 0, y: 0 }; // inclinazione voluta, da -1 a 1
  const incl = { x: 0, y: 0 }, vel = { x: 0, y: 0 };
  // giro chiesto dal cursore di rotazione (input range): stessa molla critica, nessun rimbalzo
  let giroBersaglio = 0, giro = 0, velGiro = 0;
  let trascinaY = 0, velTrascina = 0, dito: number | null = null, ultimoX = 0, ultimoT = 0;

  const suMovimento = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const b = zona.getBoundingClientRect();
    bersaglio.x = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width - 0.5) * 2));
    bersaglio.y = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height - 0.5) * 2));
    sveglia();
  };
  const aRiposo = () => { bersaglio.x = 0; bersaglio.y = 0; sveglia(); };
  zona.addEventListener('pointermove', suMovimento);
  zona.addEventListener('pointerleave', aRiposo);
  window.addEventListener('blur', aRiposo);

  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || dito !== null) return; // un dito alla volta
    dito = e.pointerId; ultimoX = e.clientX; ultimoT = performance.now(); velTrascina = 0;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* senza cattura il trascinamento funziona lo stesso dentro il canvas */ }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== dito) return;
    const ora = performance.now(), d = (e.clientX - ultimoX) * 0.012;
    trascinaY += d;
    velTrascina = d / Math.max(0.008, (ora - ultimoT) / 1000);
    ultimoX = e.clientX; ultimoT = ora;
    sveglia();
  });
  const rilascia = (e: PointerEvent) => {
    if (e.pointerId !== dito) return;
    dito = null;
    if (performance.now() - ultimoT > 80) velTrascina = 0;
    velTrascina = Math.max(-4, Math.min(4, velTrascina)); // un colpo rapido gira di circa un quarto di giro, non di più
  };
  canvas.addEventListener('pointerup', rilascia);
  canvas.addEventListener('pointercancel', rilascia);

  // --- ciclo: disegna solo quando serve ------------------------------------
  let visibile = true, rafId = 0, ultimo = 0, t = 0, fermo = 0;
  const io = new IntersectionObserver((es) => { visibile = es[0].isIntersecting; if (visibile) sveglia(); }, { rootMargin: '100px' });
  io.observe(contenitore);
  document.addEventListener('visibilitychange', sveglia);

  function passo(ora: number) {
    rafId = 0;
    if (!pronto || !visibile || document.hidden) return;
    const dt = Math.min(0.05, (ora - ultimo) / 1000 || 0.016);
    ultimo = ora; t += dt;
    const calmo = ridotto();

    // molla: rigidità 70, smorzamento 16,7 (critico: arriva senza oscillare)
    let movimento = 0;
    for (const k of ['x', 'y'] as const) {
      const acc = (bersaglio[k] - incl[k]) * 70 - vel[k] * 16.7; // smorzamento critico: arriva senza oscillare (niente rimbalzo)
      vel[k] += acc * dt; incl[k] += vel[k] * dt;
      movimento += Math.abs(vel[k]) + Math.abs(bersaglio[k] - incl[k]);
    }
    // inerzia del trascinamento al tocco
    if (dito === null && Math.abs(velTrascina) > 0.02) { trascinaY += velTrascina * dt; velTrascina *= Math.pow(0.05, dt); movimento += Math.abs(velTrascina); }
    else if (dito === null) velTrascina = 0;

    const accGiro = (giroBersaglio - giro) * 70 - velGiro * 16.7;
    velGiro += accGiro * dt; giro += velGiro * dt;
    movimento += Math.abs(velGiro) + Math.abs(giroBersaglio - giro);

    perno.rotation.set(riposo.x + incl.y * 0.32, riposo.y + incl.x * 0.7 + trascinaY + giro, 0);

    if (!calmo) {
      fluttua.position.y = Math.sin(t * 0.9) * 0.0018;
      fluttua.rotation.z = Math.sin(t * 0.6) * 0.025;
      schermata.map = fotogrammi[Math.floor(t * 8) % 8];
    } else {
      fluttua.position.y = 0; fluttua.rotation.z = 0; schermata.map = fotogrammi[0];
    }
    // passaggio di colore morbido
    if (!colore.equals(coloreTarget)) {
      colore.lerp(coloreTarget, Math.min(1, dt * 10));
      if (Math.abs(colore.r - coloreTarget.r) + Math.abs(colore.g - coloreTarget.g) + Math.abs(colore.b - coloreTarget.b) < 0.003) colore.copy(coloreTarget);
      guscio.color.copy(colore); guscio.attenuationColor.copy(colore); tingiCircuiti();
      movimento += 1;
    }
    disegna();
    // con il movimento ridotto e nulla che si muove, il ciclo si ferma finché non arriva un input
    fermo = movimento < 0.0005 ? fermo + dt : 0;
    if (!(calmo && fermo > 0.5)) rafId = requestAnimationFrame(passo);
  }
  function disegna() { if (pronto) renderer.render(scena, camera); }
  function sveglia() { if (!rafId) { ultimo = performance.now(); rafId = requestAnimationFrame(passo); } }
  function avvia() { inquadra(); sveglia(); }

  renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); pronto = false; contenitore.classList.add('is-error'); });

  return {
    impostaColore(nome) { coloreTarget.set(COLORI[nome]); sveglia(); },
    impostaGiro(radianti) { giroBersaglio = radianti; sveglia(); },
    stato() { return { inclinazione: { ...incl }, rotazione: { x: perno.rotation.x, y: perno.rotation.y } }; },
    distruggi() {
      cancelAnimationFrame(rafId); ro.disconnect(); io.disconnect();
      zona.removeEventListener('pointermove', suMovimento); zona.removeEventListener('pointerleave', aRiposo);
      window.removeEventListener('blur', aRiposo); document.removeEventListener('visibilitychange', sveglia);
      scena.traverse((n) => { const m = n as THREE.Mesh; if (m.isMesh) m.geometry.dispose(); });
      [guscio, vetro, schermata, ...circuiti].forEach((m) => m.dispose());
      fotogrammi.forEach((t) => t.dispose());
      pmrem.dispose(); draco.dispose(); renderer.dispose(); canvas.remove();
    },
  };
}
