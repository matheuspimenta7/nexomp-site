# Comercial 3D da logo (15 s, 1920×1080, 60 fps)

Cena em Three.js. Cada quadro é calculado só pelo tempo `t`, então o resultado é sempre igual.

| Tempo | Plano |
|---|---|
| 0–2,5 s | Silhueta do N revelada por um feixe de luz |
| 2,5–5 s | Closes extremos do metal (quina chanfrada e faixa diagonal) |
| 5–8,4 s | Órbita: o N se abre em 4 peças ("4 PEÇAS") e se reconecta ("1 CONEXÃO") |
| 8,4–10,7 s | Rotação em câmera lenta ("NOVO SÍMBOLO") |
| 10,7–15 s | NEXOMP entra letra a letra; slogan; logo centralizada |

## Gerar de novo
```bash
npm install
python3 -m http.server 8765
node shoot.cjs fr 60 0 15
ffmpeg -framerate 60 -i fr/f%04d.png -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart comercial.mp4
```
Para mudar textos: `gen_data.py` (precisa de `geo.py` e das fontes Montserrat em `fonts/`).
