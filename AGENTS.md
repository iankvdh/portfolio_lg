# AGENTS — portfolio de Lara Gorecki

Portfolio de diseño gráfico desplegado en Vercel. La primera versión es una
página blanca. La etapa visual toma como referencia el uso de movimiento y
medios de CAN Creative Studio, con la identidad y los trabajos de Lara.

## Stack y estructura

- Astro estático con TypeScript estricto, Tailwind CSS v4 y Bun. Usar CSS y
  scripts de Astro para las interacciones y las animaciones. Evaluar GSAP
  cuando una secuencia necesite coordinar varias animaciones con el scroll.
- Las páginas van en `src/pages/` y el CSS global en `src/styles/`. Al sumar
  componentes reutilizables, usar `src/components/`. Mantener la lógica de
  animación en `src/animations/`.
- Usar `<Image>` o `<Picture>` de `astro:assets` para las imágenes de proyectos,
  con `sizes` y `alt` según su función. Guardar los originales y el material
  privado fuera del contenido publicado y del historial de Git.

## Mobile, accesibilidad y rendimiento

- Diseñar mobile first. Validar desde 320 px, sin scroll horizontal ni
  contenido cortado. Revisar a 360 px, 768 px y en escritorio. Cuando haya
  animaciones con carga significativa, probarlas también en un celular real.
- Dar a las acciones con hover una alternativa táctil y de teclado. Usar
  controles táctiles de al menos 44 × 44 px y mantener visible el foco.
- Respetar `prefers-reduced-motion` tanto en CSS como en TypeScript. Mantener
  el contenido y la navegación disponibles con movimiento reducido.
- Priorizar `transform` y `opacity` para las animaciones. Pausar el trabajo
  continuo fuera de pantalla y simplificar los efectos costosos en mobile.

## Desarrollo y Git

- Usar `make install` antes del primer `make dev`. Ejecutar `make check` antes
  de abrir un PR. La CI valida lint, tipos, tests y build.
- Crear ramas de trabajo desde `develop` y abrir los PR contra esa rama.
  Publicar con un PR de `develop` a `main`. Usar Conventional Commits en
  español y un commit por cambio. Omitir líneas `Co-Authored-By`.
- Adjuntar una captura o un video en los PR que cambien la interfaz o el
  movimiento.
