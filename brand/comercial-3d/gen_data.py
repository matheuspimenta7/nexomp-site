"""Dados da cena: peças do N e letras (em curvas) para a tipografia cinética. Altura das maiúsculas = 1."""
import sys, json
sys.path.insert(0, '.')
from geo import pieces
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
FD = 'fonts/Montserrat-{}.ttf'  # github.com/JulietaUla/Montserrat (licença OFL)

def text(t, weight='Regular', track=0.18):
    f = TTFont(FD.format(weight)); gs = f.getGlyphSet(); cm = f.getBestCmap()
    s = 1 / (f['OS/2'].sCapHeight or 700)
    x = 0.0; out = []; first = True
    for ch in t:
        g = gs[cm[ord(ch)]]
        bp = BoundsPen(gs); g.draw(bp)
        if first and bp.bounds: x -= bp.bounds[0] * s; first = False
        pen = SVGPathPen(gs)
        g.draw(TransformPen(pen, (s, 0, 0, s, 0, 0)))   # y para cima, como na cena 3D
        d = pen.getCommands()
        if d:
            b = bp.bounds
            out.append(dict(ch=ch, d=d, x=x, cx=x + (b[0] + b[2]) / 2 * s))
        x += g.width * s + track
    width = x - track
    # largura real até o fim da última letra
    last = out[-1]
    return dict(letters=out, width=width)

data = dict(
    pieces=[[[px / 100, -py / 100] for px, py in P] for P in pieces()],
    nexomp=text('NEXOMP', 'Regular', 0.18),
    slogan=text('MENTORIA • IA • INVESTIMENTOS', 'Regular', 0.25),
    w1=text('4 PEÇAS', 'Light', 0.22),
    w2=text('1 CONEXÃO', 'Light', 0.22),
    w3=text('NOVO SÍMBOLO', 'Light', 0.22),
)
open('data.js', 'w').write('export const DATA = ' + json.dumps(data) + ';\n')
print({k: round(v['width'], 2) for k, v in data.items() if k != 'pieces'})
