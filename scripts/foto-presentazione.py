"""Prepara le immagini dell'ultima presentazione (Figma Slides) per il sito: due misure webp e la tabella src/data/foto.ts.
Uso: python -I scripts/foto-presentazione.py <cartella con le immagini di partenza>"""
import sys, os, json
sys.path.append(os.path.join(os.environ['APPDATA'], 'Python', 'Python313', 'site-packages'))
from PIL import Image
origine = sys.argv[1]
qui = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dest = os.path.join(qui, 'public', 'img', 'presentazione')
os.makedirs(dest, exist_ok=True)
NOMI = '''codini-giallo cappello-giallo piume-azzurro ricci-fucsia afro-lime nero-giallo rasato-azzurro stupore-fucsia ciuffo-lime
barba-azzurro maglia-lime occhiali-giallo braccio-fucsia campo campo-scontorno autenticita consapevolezza connessione vera-lime
scatola-lime scatola-fronte-lime scatola-aperta scatola-azzurro charm-traslucidi charm-opachi telefoni profilo
metro pensilina-notte fermata-grandangolo disegno-schermo disegno-rotella disegno-touch disegno-battito disegno-sudorazione disegno-accelerometro'''.split()
# i disegni si ritagliano attorno al dispositivo e alla sua etichetta (frazioni della larghezza), così il testo resta leggibile
RITAGLI = {'disegno-schermo': (.075, .67), 'disegno-rotella': (.35, .985), 'disegno-touch': (.02, .67), 'disegno-battito': (.05, .92), 'disegno-sudorazione': (.05, .84), 'disegno-accelerometro': (.27, .87)}
tab = {}
for n in NOMI:
    im = Image.open(os.path.join(origine, n + '.webp'))
    im = im.convert('RGBA' if im.mode == 'RGBA' and im.getextrema()[3][0] < 250 else 'RGB')
    if n in RITAGLI:
        a, b = RITAGLI[n]
        im = im.crop((round(a * im.width), 0, round(b * im.width), im.height))
    w, h = im.size
    p = 480 if h >= w else 900
    mis = [p] if w <= p * 1.2 else [p, w]
    for m in mis:
        f_dest = os.path.join(dest, f'{n}-{m}.webp')
        if os.path.exists(f_dest) and n not in RITAGLI:
            continue  # già pronta
        i = im if m == w else im.resize((m, round(h * m / w)), Image.LANCZOS)
        i.save(f_dest, quality=84, method=4)
    tab[n] = dict(w=w, h=h, misure=mis, scontorno=im.mode == 'RGBA')
with open(os.path.join(qui, 'src', 'data', 'foto.ts'), 'w', encoding='utf-8', newline='\n') as f:
    f.write('/** Immagini dell\'ultima presentazione del gruppo. File generato da scripts/foto-presentazione.py: non modificare a mano. */\n')
    f.write('export const FOTO = ' + json.dumps(tab, indent=2) + ' as const;\nexport type NomeFoto = keyof typeof FOTO;\n')
