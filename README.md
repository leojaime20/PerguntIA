# PerguntIA

Assistência em etapas para entrevistar stakeholders e exportar um pacote em **Markdown** ou **JSON** para uso em ferramentas de desenvolvimento assistido.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

O site assume publicação em **Project Pages** (`https://<usuario>.github.io/PerguntIA/`), configurada em `vite.config.ts` (`base: '/PerguntIA/'`).

## Como publicar (GitHub Pages + Actions)

1. Envie o código para o repositório remoto, branch **`main`**.
2. No GitHub: **Settings → Pages**.
3. Em **Build and deployment**, em **Source**, escolha **GitHub Actions**.
4. O workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) faz o deploy da pasta `dist` a cada push em `main`.
5. Aguarde o workflow “Deploy to GitHub Pages” concluir; a URL aparece no sumário do job e nas configurações de Pages.

Se o repositório ou o caminho do site mudarem, ajuste `base` no Vite para coincidir com o caminho do Project Page.
