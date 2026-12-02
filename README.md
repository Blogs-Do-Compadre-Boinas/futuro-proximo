# futuro-proximo

Portal editorial da **Compadre Boinas**, feito em Astro (PT, EN, DE, NL, ES).

- Publicacao: Cloudflare Pages (projeto `futuro-proximo`)
- Site: https://futuro-proximo.pages.dev
- Codigo: https://github.com/Blogs-Do-Compadre-Boinas/futuro-proximo

## Desenvolvimento

```
npm install
npm run dev
```

## Build

```
npm run build
```

## Publicar

```
.\publicar.ps1
```

O script faz `npm run build` e `wrangler pages deploy dist --project-name=futuro-proximo`.