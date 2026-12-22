# Etiqueta Clara

Web de comparativas de suplementos con datos comprobables. Hecha con [Astro](https://astro.build).

## Estructura

- `src/pages/guias/`: artículos publicados en la web (los que tienen `estado: borrador...` salen con aviso y `noindex`).
- `src/pages/`: portada, metodología, quiénes somos, afiliados, aviso legal.
- `borradores/`: versiones de trabajo con notas de revisión y tareas pendientes.

## Google

- Lo que lleva `noindex` (borradores) sale solo del sitemap: lo hace `astro.config.mjs` al compilar.
- `src/data/comparativas.ts`: páginas por búsqueda concreta (`/comparador/proteina/`…) y comparativas marca contra marca (`/comparativas/…`). Las tablas salen de `productos.ts`, así que se actualizan con él. Una comparativa se publica con `publicado: true`.
- El dominio se cambia en un único sitio: `site` en `astro.config.mjs` (canonical, sitemap y robots.txt lo usan).

## Comandos

```
npm install
npm run dev     # servidor local
npm run build   # genera dist/
```

## Despliegue (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Node: 22
