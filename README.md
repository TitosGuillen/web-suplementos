# Etiqueta Clara

Web de comparativas de suplementos con criterio de químico analítico. Hecha con [Astro](https://astro.build).

## Estructura

- `src/pages/guias/`: artículos publicados en la web (los que tienen `estado: borrador...` salen con aviso y `noindex`).
- `src/pages/`: portada, metodología, quiénes somos, afiliados, aviso legal.
- `borradores/`: versiones de trabajo con notas de revisión y tareas pendientes.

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
