"""Geometria da logo Nexomp (N de 4 peças + NEXOMP em Montserrat Light convertido em curvas).

Coordenadas do N: centro (0,0), unidades = pixels da imagem de referência (1024 px).
Tudo a 45°, simétrico por rotação de 180°, vãos iguais.
"""
import math
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

SW = 57.0      # largura das hastes (medida horizontal)
X = 124.0      # meia largura
H = 130.0      # meia altura
G = 21.0       # vão entre peças
C = G / math.sqrt(2)   # meio canal diagonal em unidades y-x
T = SW         # espessura das faixas (medida horizontal)
YB = 88.0      # ponto interno do corte inferior da haste esquerda
XR = X - SW - G  # ponta reta da faixa superior (46)


def pieces(gap=G):
    c = gap / math.sqrt(2)
    xr = X - SW - gap
    A = [(-X, -X + c), (-X + SW, -X + SW + c), (-X + SW, YB), (-X, H)]
    B = [(-H + c, -H), (-H + c + T, -H), (xr, xr - c - T), (xr, xr - c)]
    neg = lambda P: [(-x, -y) for x, y in P]
    return [A, B, neg(B), neg(A)]


def n_path(gap=G, ox=0.0, oy=0.0, s=1.0):
    out = []
    for P in pieces(gap):
        pts = [((x * s) + ox, (y * s) + oy) for x, y in P]
        out.append('M' + ' L'.join(f'{x:.2f} {y:.2f}' for x, y in pts) + ' Z')
    return ' '.join(out)


FONT = '/tmp/claude-0/s/420817482923/scratchpad/logo2/package/files/montserrat-latin-300-normal.woff2'


def word_path(text='NEXOMP', cap=76.0, track=0.0, x0=0.0, baseline=0.0, font=FONT):
    """Texto em curvas. cap = altura das maiúsculas em px; track = espaço extra entre letras em px."""
    f = TTFont(font)
    gs = f.getGlyphSet(); cmap = f.getBestCmap()
    capH = f['OS/2'].sCapHeight or 700
    s = cap / capH
    pen = SVGPathPen(gs)
    x = x0
    first = True
    boxes = []
    for ch in text:
        gname = cmap[ord(ch)]
        g = gs[gname]
        bp = BoundsPen(gs); g.draw(bp)
        lsb = bp.bounds[0] if bp.bounds else 0
        if first:
            x -= lsb * s  # encosta a primeira letra em x0
            first = False
        tp = TransformPen(pen, (s, 0, 0, -s, x, baseline))
        g.draw(tp)
        if bp.bounds:
            boxes.append((x + bp.bounds[0] * s, x + bp.bounds[2] * s))
        x += g.width * s + track
    return pen.getCommands(), boxes
