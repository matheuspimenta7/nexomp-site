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

## Versão Story (30 s, 1080×1920, 30 fps)
Mesma cena com planos mais longos (`story.js`, tabela `MAP`) e câmera aberta para o vertical. Textos ficam fora das faixas que o Instagram cobre (perfil no topo, resposta embaixo).
```bash
PAGE=story.html VW=1080 VH=1920 node shoot.cjs frv 30 0 30
ffmpeg -framerate 30 -i frv/f%04d.png -c:v libx264 -b:v 10M -pix_fmt yuv420p -movflags +faststart story.mp4
```
