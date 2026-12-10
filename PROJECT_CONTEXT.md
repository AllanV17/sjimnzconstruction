# Contexto del proyecto

## Línea base del 27 de noviembre de 2026

El cliente aprobó Home, About, Services y Contact Us para la presentación de avances. Esta versión de cuatro páginas es la referencia para comparar futuros cambios de contenido, encuadre, tipografía y comportamiento responsive.

## Estado al 10 de diciembre de 2026

La consolidación estructural abarca Home, Services, Our Work y Contact Us. Our Work reúne la presentación de la empresa y la galería. About permanece como ruta de redirección. Se conservan las composiciones aprobadas y los recursos fotográficos actuales para la próxima etapa.

## Arquitectura

- Las páginas principales son Home (`/`), Services (`/services/`), Our Work (`/our-work/`) y Contact Us (`/contact/`). Astro genera una redirección HTML estática de `/about/` a `/our-work/` bajo el prefijo de GitHub Pages.
- Las cuatro rutas tienen archivos propios en `src/pages/`. Cada página proporciona su título y descripción a `src/layouts/BaseLayout.astro`, que carga los estilos globales, la fuente principal, el enlace de salto al contenido, el Navbar y el Footer.
- `Navbar.astro` usa la cabecera del Home sobre la fotografía y una cabecera carbón en el flujo normal de las páginas interiores. El menú móvil utiliza `details` y `summary`. `NavLinks.astro` comparte las rutas y marca la página activa en la cabecera de escritorio, el menú móvil y el Footer.
- `Hero.astro` y `HomeSections.astro` componen el Home. `FinalCta.astro` comparte la llamada editorial a presupuesto entre Home, Services y Our Work. Los botones editoriales usan estilos comunes y la flecha de `EditorialButtonArrow.astro`. Navbar y Footer comparten el enlace compacto a WhatsApp. La navegación de ambos conserva la ruta interna a Contact Us.
- `src/contact.ts` centraliza los datos y destinos de teléfono, WhatsApp, correo y Google Maps, además del número de licencia.
- `src/styles/global.css` contiene la tipografía, los estilos compartidos y el diseño del Home. Services, Our Work y Contact Us mantienen sus composiciones en sus archivos de página. Los bloques interiores y los bloques editoriales del Home usan un ancho máximo común de 1180 px. El hero del Home conserva su composición a ancho completo.
- `astro.config.mjs` configura salida estática, barra final y el prefijo de GitHub Pages. Los enlaces internos y las fotografías públicas se construyen con `import.meta.env.BASE_URL`. Vite resuelve las fuentes empaquetadas.

## Decisiones visuales

La paleta clara, el terracota, los separadores finos y las fotografías amplias proceden de la identidad aprobada del Home. Inter se usa para títulos y texto, e IBM Plex Mono para etiquetas. Vite empaqueta las fuentes desde `src/assets/fonts/` y las licencias se publican en `public/fonts/`. [Referencia original del Home](https://www.figma.com/design/fmWXkYn5oN9KKf4nukXSyK/Tiki-Hostal?node-id=232-1679)

Home enlaza desde su introducción a la empresa hacia Our Work. Home, Services y Our Work comparten el CTA editorial con presupuesto por WhatsApp y llamada directa.

Our Work presenta la identidad de la empresa, el liderazgo de Sergio J. Jimenez, una selección fotográfica y el proceso de trabajo. Conserva las fotos del hero de About, con un encuadre panorámico a partir de 768 px y otra toma en móvil. Services reúne el catálogo comercial y conserva en móvil el orden de título, fotografía, descripción y enlace. El bloque de revestimientos mantiene una imagen amplia y una jerarquía tipográfica secundaria.

`WorkGallery.astro` reúne las fotografías en una lista ordenada de entradas con archivo, categoría, texto alternativo y dimensiones. Los filtros se generan a partir de las categorías presentes. El visor nativo recorre la selección visible y devuelve el foco al enlace que lo abrió. Cada miniatura enlaza a su foto cuando se navega sin JavaScript.

## Recursos publicados

### Identidad corporativa

El manual v1.1 establece «Sjimnz Construction LLC» para los textos y «Sjimnz Construction LLC.» dentro del logotipo. Los originales se consultan en `C:\Users\Allan\Desktop\Trabajo\Jimenez\Recursos\Manual de marca`. El logotipo blanco de `public/images/brand/` procede del kit del manual.

- El Navbar y el Footer de las cuatro páginas usan exclusivamente el SVG oficial blanco de `public/images/brand/logo-blanco.svg`. Se retiró la copia en color tras unificar las cabeceras.
- El logotipo conserva la proporción 1178 × 563. Desde 1024 px, el logotipo mide 180 × 86 px en el Navbar y 192 × 91,8 px en el Footer. Estos anchos quedan por debajo de los 240 px recomendados por el manual para ajustar el peso visual de la marca. La cabecera mide 117 px y deja unos 15 px libres arriba y abajo. La fotografía, el sombreado y el texto del hero comparten la referencia de altura de la cabecera. Entre 768 y 1023 px, la cabecera conserva sus 156 px de alto.
- Por debajo de 1024 px, Navbar y Footer comparten el ancho de marca mediante `clamp(112px, 20vw, 140px)`. Hasta 560 px mide 112 px y desde 700 px llega a 140 px. Es una excepción al mínimo recomendado de 240 px del manual. El Home móvil conserva la cabecera oscura superpuesta, con 15 px de espacio arriba y abajo y el control de menú de 44 × 44 px centrado. Los interiores conservan el fondo carbón (#252923) en todos los anchos. En móvil, el menú del Home se superpone al hero y el de las páginas interiores desplaza el contenido hacia abajo.
- Las cuatro páginas usan los favicons del paquete `jimenez-favicons.zip`, con el símbolo blanco sobre fondo oscuro. Para las pestañas, `favicon-blanco.ico` incluye las versiones de 16, 32 y 48 px. Para los accesos directos de iOS, `favicon-blanco-180.png` se declara como `apple-touch-icon`. El layout compartido resuelve ambas rutas con `BASE_URL` para GitHub Pages.

El responsable del proyecto aprobó definitivamente la paleta actual, incluido el acento terracota. Se mantienen Inter e IBM Plex Mono. Una posible sustitución por Montserrat sigue pendiente de validación.

### Fotografías

El hero del Home utiliza `public/images/hero-modern-kitchen.webp`. Las fotografías de trabajos se sirven desde `public/images/projects/`. Las tarjetas de Services en Home usan imágenes ilustrativas aportadas como referencia, guardadas en `public/images/services/`. Estas imágenes de referencia representan los tipos de servicio ofrecidos.

| Uso | Archivo publicado | Original |
| --- | --- | --- |
| Home, introducción | interior-wood-ceiling.webp | new-project1.jpeg |
| Home, tarjeta de renovaciones | kitchen-renovation.webp (1200 × 800 px, 82 386 bytes) | Imagen ilustrativa de cocina adjunta |
| Home, tarjeta de acabados | drywall-finishing.webp (1200 × 800 px, 82 544 bytes) | Imagen ilustrativa de drywall adjunta |
| Home, tarjeta de revestimientos | bathroom-tile-and-flooring.webp (1200 × 800 px, 92 492 bytes) | Imagen ilustrativa de baño adjunta |
| Our Work, galería | kitchen-detail.jpeg, bathroom.jpeg y staircase.jpg | Kitchen-7-1.jpeg, bathrooms-1.jpeg y staircase-Sjimnzconstruction.jpg |
| Our Work, galería | bathroom-vanity.webp, interior-wood-ceiling.webp y drywall-ceiling.webp | bathrooms-4.jpeg, new-project1.jpeg y drywall-sjmnzconstruction.jpeg |
| Our Work, hero de escritorio y tablet | open-plan-room.webp | new-project17.jpeg |
| Our Work, hero móvil | finished-living-room.webp | new-project19.jpeg |
| Services, renovaciones | bathroom-vanity.webp | bathrooms-4.jpeg |
| Services, acabados | drywall-ceiling.webp | drywall-sjmnzconstruction.jpeg |
| Services, revestimientos | bathroom-tilework.webp | bathrooms-1.jpeg, recorte de la pared y la cenefa |

El inventario original, las alternativas fotográficas y las capturas de revisión se conservan localmente bajo `output/`, excluido de Git. El título de Sergio J. Jimenez y los datos comerciales proceden del sitio de la empresa. [About de origen](https://www.sjimnzconstruction.com/about/) · [Sitio de origen](https://www.sjimnzconstruction.com/)

## Contacto directo

Contact Us ofrece WhatsApp, llamada y correo. Los botones «Call us» y «Send an email» usan enlaces nativos. La sección de ubicación y horarios incluye la dirección de Hatboro y su enlace a Google Maps.

## Validación preliminar

Se ejecutó `npm run build` y se revisaron las cuatro páginas en Chromium a 1440, 768, 390 y 320 px con el prefijo `/sjimnzconstruction/`. La revisión cubrió enlaces internos y anclas, estados activos, redirección de About, menú móvil, filtros, visor fotográfico y el acceso directo a las fotos sin JavaScript.

## Próxima etapa

La selección inicial de Our Work utiliza seis archivos de procedencia documentada. Quedan pendientes la selección definitiva, la verificación de procedencia y la agrupación por proyecto del lote de 43 fotografías antes de incorporarlo. La auditoría definitiva de SEO, accesibilidad y rendimiento queda para una etapa posterior. Para comparar cambios futuros, revisar las cuatro rutas a 1440, 768, 390 y 320 px.
