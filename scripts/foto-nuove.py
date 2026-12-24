"""Aggiunge a public/img/presentazione e a src/data/foto.ts le immagini della presentazione del 22/12/2026, e ritaglia le 72 emoji dei charm.
Uso: python -I scripts/foto-nuove.py <cartella origine del giro 2026-12-24_presentazione-nuova>"""
import sys, os, json, re
sys.path.append(os.path.join(os.environ['APPDATA'], 'Python', 'Python313', 'site-packages'))
from PIL import Image, ImageFilter
import numpy as np
Image.MAX_IMAGE_PIXELS = None
src = sys.argv[1]
qui = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dest = os.path.join(qui, 'public', 'img', 'presentazione')
def apri(n): return Image.open(os.path.join(src, n + '.png'))
def scontorna(n):
    """Colore dall'esportazione grande su bianco, trasparenza da quella piccola (Figma dà il fondo trasparente solo a misura naturale)."""
    g = np.asarray(apri(n).convert('RGB')).astype(float)
    a = np.asarray(Image.open(os.path.join(src, 'alfa', n + '.png')).getchannel('A').resize((g.shape[1], g.shape[0]), Image.LANCZOS)).astype(float) / 255
    c = np.where(a[..., None] > .02, (g - 255 * (1 - a[..., None])) / np.maximum(a[..., None], .02), 0)
    i = Image.fromarray(np.dstack([np.clip(c, 0, 255), a * 255]).astype('uint8'), 'RGBA')
    return i.crop(i.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox())
def scatola(n):
    i = apri(n).convert('RGB'); k = i.width / 1920
    return i.crop((round(655 * k), round(45 * k), round(1265 * k), round(1052 * k)))
F = {'gruppo': scontorna('gruppo'), 'valore-autenticita': scontorna('valore-c'), 'valore-connessione': scontorna('valore-a'), 'valore-consapevolezza': scontorna('valore-b'),
     'sussurro': apri('sussurro').convert('RGBA'), 'vista-fronte': scontorna('vista-fronte'), 'vista-aperta': scontorna('vista-aperta'), 'vista-dorso': scontorna('vista-dorso'), 'frontale': scontorna('frontale-interfaccia'),
     'scatola-chiusa': scatola('scatola-39'), 'scatola-istruzioni': scatola('scatola-41'), 'scatola-interno': scatola('scatola-42'), 'charm-tre': apri('charm-tre').convert('RGB'), 'spoiler-telefoni': apri('spoiler-56').convert('RGB')}
for a, b in {'camp-metro': 'camp-48', 'camp-pensilina': 'camp-49', 'camp-autobus': 'camp-50', 'camp-treno': 'camp-51', 'camp-galleria': 'camp-52', 'camp-ascensore': 'camp-53', 'camp-centro': 'camp-54',
             'negozio-vetrina': 'negozio-60', 'negozio-interno': 'negozio-61', 'negozio-banco': 'negozio-62', 'negozio-tavoli': 'negozio-63-cabina', 'negozio-photobooth': 'negozio-63-tavoli'}.items(): F[a] = apri(b).convert('RGB')
for p in 'schermo rotella touch microfono speaker accelerometro vibrazione sudorazione battito'.split(): F['parte-' + p] = apri('parte-' + p).convert('RGBA')
ts = os.path.join(qui, 'src', 'data', 'foto.ts'); t = open(ts, encoding='utf-8').read()
tab = json.loads(re.search(r'FOTO = (\{.*\}) as const', t, re.S).group(1))
for n, i in F.items():
    if i.width > 1920: i = i.resize((1920, round(i.height * 1920 / i.width)), Image.LANCZOS)
    w, h = i.size; p = 480 if h >= w else 900
    mis = [p, w] if w > p * 1.2 else [w]
    for m in mis: (i if m == w else i.resize((m, round(h * m / w)), Image.LANCZOS)).save(os.path.join(dest, f'{n}-{m}.webp'), quality=84, method=4)
    tab[n] = dict(w=w, h=h, misure=mis, scontorno=i.mode == 'RGBA')
with open(ts, 'w', encoding='utf-8', newline='\n') as f:
    f.write('/** Immagini delle presentazioni del gruppo. File generato da scripts/foto-presentazione.py e scripts/foto-nuove.py: non modificare a mano. */\n')
    f.write('export const FOTO = ' + json.dumps(tab, indent=2) + ' as const;\nexport type NomeFoto = keyof typeof FOTO;\n')
# emoji: 6 righe x 12, componenti separati dal bianco
from collections import deque
g = apri('emoji-griglia').convert('RGB'); s = 4
pic = np.asarray(g.resize((g.width // s, g.height // s), Image.BOX)).astype(int)
m = (pic.max(2) - pic.min(2)) > 60
m[:int(m.shape[0] * .085)] = False
vis = np.zeros_like(m); comp = []
for y, x in zip(*np.nonzero(m)):
    if vis[y, x]: continue
    q = deque([(y, x)]); vis[y, x] = True; y0 = y1 = y; x0 = x1 = x; k = 0
    while q:
        a, b = q.popleft(); k += 1; y0, y1, x0, x1 = min(y0, a), max(y1, a), min(x0, b), max(x1, b)
        for c, d in ((a+1, b), (a-1, b), (a, b+1), (a, b-1)):
            if 0 <= c < m.shape[0] and 0 <= d < m.shape[1] and m[c, d] and not vis[c, d]: vis[c, d] = True; q.append((c, d))
    if k > 2500: comp.append((y0, x0, y1, x1))
print('emoji trovate', len(comp)); comp.sort(key=lambda c: (c[0] + c[2]) / 2)
righe = [sorted(comp[i:i+12], key=lambda c: c[1]) for i in range(0, len(comp), 12)]
de = os.path.join(qui, 'public', 'img', 'emoji'); os.makedirs(de, exist_ok=True)
G = np.asarray(g).astype(float); n = 0; colori = []
for r in righe:
    for c in r:
        n += 1; cy, cx = (c[0] + c[2]) / 2 * s, (c[1] + c[3]) / 2 * s; l = max(c[2] - c[0], c[3] - c[1]) * s / 2 + 14
        y0, x0 = int(cy - l), int(cx - l); q = G[max(y0, 0):int(cy + l), max(x0, 0):min(int(cx + l), G.shape[1])]
        a = np.clip((255 - q.min(2)) / 60, 0, 1)
        col = np.clip((q - 255 * (1 - a[..., None])) / np.maximum(a[..., None], .05), 0, 255)
        e = Image.fromarray(np.dstack([col, a * 255]).astype('uint8'), 'RGBA'); L = max(e.size)
        z = Image.new('RGBA', (L, L)); z.paste(e, ((L - e.width) // 2, (L - e.height) // 2)); z.resize((min(L, 520),) * 2, Image.LANCZOS).save(os.path.join(de, f'{n:02d}-g.webp'), quality=86); z.resize((240, 240), Image.LANCZOS).save(os.path.join(de, f'{n:02d}.webp'), quality=86)
        med = np.median(q[a > .9], 0); P = {'fucsia': (248, 45, 187), 'lime': (154, 245, 27), 'giallo': (255, 238, 0), 'azzurro': (0, 154, 222)}
        colori.append(min(P, key=lambda k: sum((med - P[k]) ** 2)))
print(json.dumps(colori))
f = Image.new('RGB', (12 * 130, 6 * 145), '#f1f1f1')
from PIL import ImageDraw
d = ImageDraw.Draw(f)
for k in range(n):
    e = Image.open(os.path.join(de, f'{k+1:02d}.webp')).resize((120, 120)); x, y = k % 12 * 130 + 5, k // 12 * 145 + 18; f.paste(e, (x, y), e); d.text((x, y - 14), str(k + 1), fill='black')
f.save(os.path.join(src, '..', 'fogli', 'emoji.jpg'))
