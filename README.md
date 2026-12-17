# Portfolio de Lara Gorecki

Portfolio de diseño gráfico. La base sirve una página blanca desde Astro y se
publica en Vercel.

## Desarrollo

Usá Bun 1.4.5, Node.js 24 y GNU Make.

```bash
make install   # dependencias con lockfile y hook de pre-commit
make dev       # http://localhost:4321
make check     # lint, tipos, tests y build
make preview   # sirve el build de producción en local
```

El build estático queda en `dist/`. Vitest acepta la suite vacía durante el
arranque. Las pautas de desarrollo están en [AGENTS.md](./AGENTS.md).

## Publicación

Los PR y los pushes a `develop` o `main` disparan el check `validar` de GitHub
Actions. Los cambios se integran por PR a `develop` y se publican mediante un PR
de `develop` a `main`.

El proyecto de Vercel debe vincularse a `iankvdh/portfolio_lg` en la cuenta
`iankvdh`, con `main` como rama de producción, el check `validar` como
requisito de promoción y Vercel Authentication desactivado para compartir
previews por enlace. Vercel toma los comandos y la carpeta de salida de
[`vercel.json`](./vercel.json).

Para verificar el flujo, abrí la preview del PR en una ventana privada y
comprobá que `/` carga. Después de integrar en `develop`, revisá que el deploy
de producción siga apuntando al commit anterior. Al publicar desde `main`,
comprobá en Vercel que el commit validado aparece como el deploy de producción.
