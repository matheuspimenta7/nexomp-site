# Lupo: conceito de site

Proposta criativa, **não oficial**, sem vínculo com a Lupo S.A. Marca, fotos e produtos pertencem à Lupo.
A compra acontece em lupo.com.br. O site não coleta dados e pede aos buscadores para não ser indexado.

## Ideia
O "L" da Lupo são dois fios paralelos. Por isso o site inteiro é uma malha: a capa é tecida na hora e as cenas trocam em carreiras, como numa máquina de tecer.

| Seção | O que faz | Por quê |
|---|---|---|
| Destaques | 5 peças em tela cheia, com 3 motivos cada | Vende o benefício, não só a foto |
| Cores | 7 desejos de Ano Novo, 7 cores | Dá motivo para comprar agora |
| Malha | Trama ampliada que reage ao toque | Mostra a tecnologia em vez de citar |
| Peças | 22 produtos, cores agrupadas, nome inteiro | O site atual repete a peça a cada cor |
| Lojas | 922 pontos, um por loja, viram o "L" | O varejo é a força da marca |
| História | Um relógio que anda de 1888 até hoje | O fundador era relojoeiro |

## Comandos
```bash
npm install
npm run catalogo      # atualiza preços, tamanhos e estoque da loja oficial
npm i --no-save @imgly/background-removal-node && npm run imagens   # baixa fotos e faz recortes
npm run dev           # desenvolvimento
npm run build         # site em dist/
npm run build:unico   # um único HTML em dist-unico/
```

As fotos não vão para o repositório (é público e elas são da Lupo). Sem elas, o site usa as fotos do CDN da própria loja; os recortes sem fundo só existem depois de `npm run imagens`.

Os textos dos produtos ficam em `scripts/selecao.mjs`; preços e estoque, em `src/dados/catalogo.json`. As fontes dos números estão no rodapé do site.
