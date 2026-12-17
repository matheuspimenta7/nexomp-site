# Nexomp — site

Landing page da mentoria Nexomp (React + Vite + Tailwind + Motion).

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:3000
npm run build    # gera a pasta dist/ para publicar
```

- Textos, preços e contatos: `src/data/nexoData.ts`
- Política de Privacidade e Termos de Uso: `src/data/legal.ts` (preencha `SITE_DOMAIN` quando tiver domínio)
- Dados de pesquisas da seção "O mercado": `src/data/mercado.ts`
- Seções: `src/components/`
- Cores e fontes: `src/index.css`

## Publicação

O site é publicado no GitHub Pages pelo arquivo `.github/workflows/deploy.yml`:
cada envio para a branch `main` gera o build e atualiza o site sozinho.
Para ativar, em **Settings → Pages → Build and deployment → Source**, escolha **GitHub Actions**.
