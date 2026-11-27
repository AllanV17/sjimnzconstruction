# Contexto del proyecto

## Línea base del 27 de noviembre de 2026

El cliente aprobó Home, About, Services y Contact Us para la presentación de avances. Esta versión de cuatro páginas es la referencia para comparar futuros cambios de contenido, encuadre, tipografía y comportamiento responsive.

## Arquitectura

- Las cuatro rutas tienen archivos propios en `src/pages/`. Cada página proporciona su título y descripción a `src/layouts/BaseLayout.astro`, que carga los estilos globales, la fuente principal, el enlace de salto al contenido, el Navbar y el Footer.
- `Navbar.astro` usa la cabecera del Home sobre la fotografía en escritorio y una variante clara para interiores. El menú móvil utiliza `details` y `summary`. `NavLinks.astro` comparte las rutas y calcula la página activa para las navegaciones de cabecera y pie.
- `Hero.astro` y `HomeSections.astro` componen el Home. `FinalCta.astro` comparte la llamada a presupuesto entre Home, About y Services. Las solicitudes de presupuesto dirigen a Contact Us.
- `src/styles/global.css` contiene la tipografía, los componentes comunes y el diseño del Home. `src/styles/interior.css` define las composiciones interiores. Contact mantiene sus reglas específicas junto al formulario.
- `astro.config.mjs` configura salida estática, barra final y el prefijo de GitHub Pages. Los enlaces internos y las fotografías públicas se construyen con `import.meta.env.BASE_URL`. Vite resuelve las fuentes empaquetadas.

## Decisiones visuales

La paleta clara, el terracota, los separadores finos y las fotografías amplias proceden de la identidad aprobada del Home. Inter se usa para títulos y texto, e IBM Plex Mono para etiquetas. Ambas fuentes se sirven desde el proyecto con sus licencias en `public/fonts/`. [Referencia original del Home](https://www.figma.com/design/fmWXkYn5oN9KKf4nukXSyK/Tiki-Hostal?node-id=232-1679)

About utiliza un encuadre panorámico a partir de 768 px y otra fotografía en móvil. El bloque de dirección de Sergio J. Jimenez es tipográfico. Services alterna los dos servicios principales y conserva en móvil el orden de título, fotografía, descripción y enlace. El bloque de revestimientos mantiene una imagen amplia y una jerarquía tipográfica secundaria.

## Recursos publicados

El hero del Home utiliza `public/images/hero-modern-kitchen.webp`. Las marcas y los iconos SVG se sirven desde el mismo directorio. Las fotografías de trabajos se sirven desde `public/images/projects/`. La tabla identifica los originales del inventario del sitio de la empresa para reproducir los encuadres.

| Uso | Archivo publicado | Original |
| --- | --- | --- |
| Home, introducción | interior-wood-ceiling.webp | new-project1.jpeg |
| Home, servicios | kitchen.jpeg y drywall.jpeg | Kitchen-4.jpeg y drywall-sjmnzconstruction.jpeg |
| Home, galería | kitchen-detail.jpeg, bathroom.jpeg y staircase.jpg | Kitchen-7-1.jpeg, bathrooms-1.jpeg y staircase-Sjimnzconstruction.jpg |
| About, escritorio y tablet | open-plan-room.webp | new-project17.jpeg |
| About, móvil | finished-living-room.webp | new-project19.jpeg |
| Services, renovaciones | bathroom-vanity.webp | bathrooms-4.jpeg |
| Services, acabados | drywall-ceiling.webp | drywall-sjmnzconstruction.jpeg |
| Services, revestimientos | bathroom-tilework.webp | bathrooms-1.jpeg, recorte de la pared y la cenefa |

El inventario original, las alternativas fotográficas y las capturas de revisión se conservan localmente bajo `output/`, excluido de Git. El título de Sergio J. Jimenez y los datos comerciales proceden del sitio de la empresa. [About de origen](https://www.sjimnzconstruction.com/about/) · [Sitio de origen](https://www.sjimnzconstruction.com/)

## Contacto y alcance provisional

El formulario requiere nombre, correo y descripción del proyecto. El teléfono y el servicio de interés son opcionales. Tras la validación nativa, el script codifica asunto y cuerpo y abre un borrador mediante `mailto:` dirigido a `info@sjimnzconstruction.com`. El visitante revisa y envía el mensaje en su aplicación de correo. El sitio carece de backend, almacenamiento de consultas y confirmación de entrega. Los enlaces directos de teléfono, correo y Google Maps siguen disponibles.

## Próxima etapa

Los refinamientos concretos quedan pendientes de los comentarios de la presentación. La recepción directa de solicitudes desde un backend queda fuera del alcance aprobado. Para comparar cambios futuros, revisar las cuatro rutas a 1440, 768, 390 y 320 px, con atención al recorte del hero de About, la jerarquía de Services, los enlaces activos y el borrador de Contact Us.
