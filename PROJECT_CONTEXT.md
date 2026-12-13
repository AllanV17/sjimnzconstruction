# Contexto del proyecto

## Línea base del 27 de noviembre de 2026

El cliente aprobó Home, About, Services y Contact Us para la presentación de avances. Esta versión de cuatro páginas es la referencia para comparar futuros cambios de contenido, encuadre, tipografía y comportamiento responsive.

## Versión comercial

El sitio presenta Home, Services, Our Work y Contact Us. Our Work incorpora la presentación de la empresa y la galería. About permanece como ruta de redirección. La referencia visual sigue siendo la composición aprobada por el cliente.

## Arquitectura

- Las páginas principales son Home (`/`), Services (`/services/`), Our Work (`/our-work/`) y Contact Us (`/contact/`). Astro genera una redirección HTML estática de `/about/` a `/our-work/` bajo el prefijo de GitHub Pages.
- Las cuatro rutas tienen archivos propios en `src/pages/`. Cada página proporciona su título y descripción a `src/layouts/BaseLayout.astro`, que carga los estilos globales, la fuente principal, el enlace de salto al contenido, el Navbar y el Footer.
- `Navbar.astro` usa la cabecera del Home sobre la fotografía y una cabecera carbón en el flujo normal de las páginas interiores. El menú móvil utiliza `details` y `summary`. `NavLinks.astro` comparte las rutas y marca la página activa en la cabecera de escritorio, el menú móvil y el Footer.
- `Hero.astro` y `HomeSections.astro` componen el Home. `FinalCta.astro` ofrece el cierre terracota con presupuesto y teléfono en Home y una variante editorial tipográfica en Services y Our Work. Los botones editoriales usan estilos comunes y la flecha de `EditorialButtonArrow.astro`. Navbar y Footer comparten el enlace compacto a WhatsApp. La navegación de ambos conserva la ruta interna a Contact Us.
- `src/contact.ts` centraliza los datos y destinos de teléfono, WhatsApp, correo y Google Maps, además del número de licencia.
- `src/styles/global.css` contiene la tipografía, los estilos compartidos y el diseño del Home. Services, Our Work y Contact Us mantienen sus composiciones en sus archivos de página. Los bloques interiores y los bloques editoriales del Home usan un ancho máximo común de 1180 px. El hero del Home conserva su composición a ancho completo.
- `astro.config.mjs` configura salida estática, barra final y el prefijo de GitHub Pages. Los enlaces internos y las fotografías públicas se construyen con `import.meta.env.BASE_URL`. Vite resuelve las fuentes empaquetadas.
- Las cuatro páginas comparten un fundido entre documentos mediante `@view-transition`. La navegación sigue siendo multipágina y los controladores se inicializan con cada documento nuevo. `BaseLayout.astro` usa `IntersectionObserver` para mostrar una sola vez los bloques seleccionados fuera de la vista inicial y vuelve a observar los pendientes al restaurar una página desde el historial. Los efectos respetan `prefers-reduced-motion`.

## Decisiones visuales

La paleta clara, el terracota, los separadores finos y las fotografías amplias proceden de la identidad aprobada del Home. Inter se usa para títulos y texto, e IBM Plex Mono para etiquetas. Vite empaqueta las fuentes desde `src/assets/fonts/` y las licencias se publican en `public/fonts/`. [Referencia original del Home](https://www.figma.com/design/fmWXkYn5oN9KKf4nukXSyK/Tiki-Hostal?node-id=232-1679)

Home enlaza desde su introducción a la empresa hacia Our Work. Las tarjetas de Home enlazan directamente a los tres servicios por ancla. En Services, el catálogo comienza debajo del hero. Las etiquetas descriptivas de las cuatro páginas se muestran sin numeración decorativa. Services y Our Work cierran con la etiqueta, el título y la descripción centrados sobre marfil.

Our Work presenta la identidad de la empresa, el liderazgo de Sergio J. Jimenez, una selección fotográfica y el proceso de trabajo. Su hero usa la cocina 0024 en móvil y un tríptico residencial a partir de 768 px. Services conserva en móvil el orden de título, fotografía, descripción y enlace. `ServiceCarousel.astro` mantiene el marco 3:2 de cada servicio, muestra la fotografía completa y asigna a cada carrusel sus propios controles.

`WorkGallery.astro` reúne las fotografías en una lista ordenada de entradas con archivo, categoría, texto alternativo y dimensiones. Los filtros se generan a partir de las categorías presentes. El visor nativo compartido (`PhotoViewer.astro`) recorre la selección visible de Our Work y devuelve el foco al enlace que lo abrió. Cada miniatura enlaza a su foto cuando se navega sin JavaScript. En Services, el mismo visor recorre las fotos del carrusel que lo abrió y lo sincroniza con la última foto vista al cerrar.

## Recursos publicados

### Identidad corporativa

El manual v1.1 establece «Sjimnz Construction LLC» para los textos y «Sjimnz Construction LLC.» dentro del logotipo. Los originales se consultan en `C:\Users\Allan\Desktop\Trabajo\Jimenez\Recursos\Manual de marca`. El logotipo blanco de `public/images/brand/` procede del kit del manual.

- El Navbar y el Footer de las cuatro páginas usan exclusivamente el SVG oficial blanco de `public/images/brand/white-logo.svg`. Se retiró la copia en color tras unificar las cabeceras.
- El logotipo conserva la proporción 1178 × 563. Desde 1024 px, el logotipo mide 180 × 86 px en el Navbar y 192 × 91,8 px en el Footer. Estos anchos quedan por debajo de los 240 px recomendados por el manual para ajustar el peso visual de la marca. La cabecera mide 117 px y deja unos 15 px libres arriba y abajo. La fotografía, el sombreado y el texto del hero comparten la referencia de altura de la cabecera. Entre 768 y 1023 px, la cabecera conserva sus 156 px de alto.
- Por debajo de 1024 px, Navbar y Footer comparten el ancho de marca mediante `clamp(112px, 20vw, 140px)`. Hasta 560 px mide 112 px y desde 700 px llega a 140 px. Es una excepción al mínimo recomendado de 240 px del manual. El Home móvil conserva la cabecera oscura superpuesta, con 15 px de espacio arriba y abajo y el control de menú de 44 × 44 px centrado. Los interiores conservan el fondo carbón (#252923) en todos los anchos. En móvil, el menú del Home se superpone al hero y el de las páginas interiores desplaza el contenido hacia abajo.
- Las cuatro páginas usan los favicons del paquete `jimenez-favicons.zip`, con el símbolo blanco sobre fondo oscuro. Para las pestañas, `favicon.ico` incluye las versiones de 16, 32 y 48 px. Para los accesos directos de iOS, `apple-touch-icon.png` se declara como `apple-touch-icon`. El layout compartido resuelve ambas rutas con `BASE_URL` para GitHub Pages.

El responsable del proyecto aprobó definitivamente la paleta actual, incluido el acento terracota. Se mantienen Inter e IBM Plex Mono. Una posible sustitución por Montserrat sigue pendiente de validación.

### Fotografías

`src/project-photos.ts` conserva los IDs de la selección de `Produccion web` (`SELECCION_WEB.md`), dimensiones y textos alternativos. Cada ID apunta a un único archivo publicado en `public/images/projects/`. La galería y los carruseles reutilizan esas rutas. Las fotografías 0023, 0032 y 0033 se optimizaron a WebP en la etapa anterior. El renombrado final conserva sus bytes.

| Página   | Ubicación                            | IDs en orden                       |
| -------- | ------------------------------------ | ---------------------------------- |
| Home     | What we do                           | 0052                               |
| Home     | Tarjetas de drywall y revestimientos | 0035, 0031                         |
| Services | Kitchen & Bathroom Renovations       | 0024, 0039, 0048, 0025, 0032, 0044 |
| Services | Drywall, Spackle & Painting          | 0035, 0033, 0023, 0055             |
| Services | Ceramic Tile & Flooring              | 0031, 0042, 0041, 0045, 0026       |
| Our Work | Hero móvil                           | 0024                               |
| Our Work | Kitchens                             | 0024, 0053, 0039, 0048             |
| Our Work | Bathrooms                            | 0025, 0032, 0044, 0026, 0045       |
| Our Work | Interiors                            | 0031, 0042, 0052, 0035, 0033       |

| ID de origen | Archivo web anterior                                      | Archivo publicado                                 |
| ------------ | --------------------------------------------------------- | ------------------------------------------------- |
| 0023         | `0023-paneles-de-yeso-y-andamio.webp`                     | `sloped-drywall-ceiling-with-scaffolding.webp`    |
| 0024         | `0024-cocina-con-campana-y-encimeras-claras.jpg`          | `kitchen-range-hood-and-light-countertops.jpg`    |
| 0025         | `0025-vista-general-con-tina-y-mampara.jpg`               | `green-bathroom-with-tub-and-shower-screen.jpg`   |
| 0026         | `0026-tina-empotrada-y-piso-claro.jpg`                    | `built-in-tub-and-light-floor-tile.jpg`           |
| 0031         | `0031-estancia-amplia-con-piso-de-madera.jpg`             | `open-room-with-hardwood-flooring.jpg`            |
| 0032         | `0032-vista-general-con-mosaico-bicolor.webp`             | `bathroom-with-black-and-white-mosaic.webp`       |
| 0033         | `0033-ventana-en-arco-y-paneles-de-yeso.webp`             | `arched-window-with-unfinished-drywall.webp`      |
| 0035         | `0035-juntas-de-yeso-y-muro-de-piedra.jpg`                | `sloped-drywall-ceiling-and-stone-wall.jpg`       |
| 0039         | `0039-vista-frontal-de-gabinetes-y-electrodomesticos.jpg` | `white-kitchen-cabinets-and-steel-appliances.jpg` |
| 0041         | `0041-detalle-de-revestimiento-junto-a-mampara.jpg`       | `light-floor-tile-beside-shower-screen.jpg`       |
| 0042         | `0042-entrada-con-ventanales-y-piso-de-madera.jpg`        | `windowed-entry-with-hardwood-flooring.jpg`       |
| 0044         | `0044-ducha-corredera-con-nicho.jpg`                      | `sliding-glass-shower-and-recessed-niche.jpg`     |
| 0045         | `0045-ducha-con-banco-y-piso-hexagonal.jpg`               | `shower-bench-and-hexagonal-tile.jpg`             |
| 0048         | `0048-fregadero-frontal-y-salpicadero.jpg`                | `apron-front-sink-and-tiled-backsplash.jpg`       |
| 0052         | `0052-entrada-con-escalera-y-piso-de-madera.jpg`          | `arched-entry-with-staircase.jpg`                 |
| 0053         | `0053-ventana-panoramica-y-carpinteria-oscura.jpg`        | `panoramic-kitchen-window-and-dark-cabinets.jpg`  |
| 0055         | `0055-detalle-de-ventana-en-arco-con-madera.jpg`          | `arched-window-with-wood-trim.jpg`                |

El hero de Home usa `hero-modern-kitchen.webp` (1672 × 941 px) y un candidato móvil de 864 px derivado de ese archivo. La referencia original correspondiente es `Recursos/Cocina moderna con vistas al bosque.png`. El tríptico de Our Work procede de `our-work-hero-desktop.png` (2172 × 724 px) y se publica en WebP con un candidato de 1200 px. El antiguo `our-work-hero-responsive.jpg` era idéntico a la foto 0024. La tarjeta de renovaciones del Home usa la imagen ilustrativa de cocina adjunta. Los archivos fuente externos se conservan en sus ubicaciones originales.

Otros renombrados bajo `public/images/`:

| Archivo anterior                   | Archivo publicado                               |
| ---------------------------------- | ----------------------------------------------- |
| `brand/logo-blanco.svg`            | `brand/white-logo.svg`                          |
| `brand/favicon-blanco.ico`         | `brand/favicon.ico`                             |
| `brand/favicon-blanco-180.png`     | `brand/apple-touch-icon.png`                    |
| `menu.svg`                         | `menu-icon.svg`                                 |
| `our-work-hero-desktop.webp`       | `residential-remodeling-triptych.webp`          |
| `our-work-hero-desktop-1200.webp`  | `residential-remodeling-triptych-1200.webp`     |
| `services/kitchen-renovation.webp` | `services/kitchen-renovation-illustration.webp` |

Se retiraron de la publicación los siguientes recursos de reserva tras revisar rutas directas, datos, hojas de estilo y variantes responsive. El inventario anterior y sus copias siguen disponibles localmente en `output/photo-audit/`, excluido de Git.

| Recurso retirado                           | Referencia original                                 |
| ------------------------------------------ | --------------------------------------------------- |
| `arrow.svg`                                | Icono de flecha sustituido por SVG integrado        |
| `services/drywall-finishing.webp`          | Imagen ilustrativa de drywall adjunta               |
| `services/bathroom-tile-and-flooring.webp` | Imagen ilustrativa de baño adjunta                  |
| `projects/bathroom-tilework.webp`          | `bathrooms-1.jpeg`, recorte de la pared y la cenefa |
| `projects/bathroom-vanity.webp`            | `bathrooms-4.jpeg`                                  |
| `projects/bathroom.jpeg`                   | `bathrooms-1.jpeg`                                  |
| `projects/drywall-ceiling.webp`            | `drywall-sjmnzconstruction.jpeg`                    |
| `projects/finished-living-room.webp`       | `new-project19.jpeg`                                |
| `projects/interior-wood-ceiling.webp`      | `new-project1.jpeg`                                 |
| `projects/kitchen-detail.jpeg`             | `Kitchen-7-1.jpeg`                                  |
| `projects/open-plan-room.webp`             | `new-project17.jpeg`                                |
| `projects/staircase.jpg`                   | `staircase-Sjimnzconstruction.jpg`                  |

El título de Sergio J. Jimenez y los datos comerciales proceden del sitio de la empresa. [About de origen](https://www.sjimnzconstruction.com/about/) · [Sitio de origen](https://www.sjimnzconstruction.com/)

## Contacto directo

Contact Us ofrece WhatsApp, llamada y correo. Los botones «Call us» y «Send an email» usan enlaces nativos. La ubicación visible de la empresa se escribe «Hatboro, Pennsylvania». Contact Us y el Footer muestran la dirección completa «499 W County Line Rd, Hatboro, Pennsylvania 19040, USA». El enlace a Google Maps conserva la dirección normalizada en la consulta.

## Indexación y publicación

`BaseLayout.astro` genera canonical y Open Graph para las cuatro páginas. Home declara el negocio en JSON-LD con los datos de `src/contact.ts`. `src/site-pages.ts` alimenta la navegación y el sitemap. About conserva su redirección HTML con canonical de Our Work y `noindex`.

`astro.config.mjs` apunta a `https://allanv17.github.io/sjimnzconstruction/`. El build incluye `sitemap.xml` y `robots.txt`. En un sitio de proyecto, GitHub Pages sirve ambos dentro del prefijo. Los robots consultan `/robots.txt` en la raíz del host. Mientras se use el prefijo, se puede enviar el sitemap desde una propiedad verificada de Search Console. Al confirmar el dominio comercial, actualizar `site` y `base`, configurar el host y volver a comprobar las rutas absolutas y la raíz. [Referencia de Google sobre robots.txt](https://support.google.com/webmasters/answer/6062598?hl=en)

## Carga y privacidad

Inter e IBM Plex Mono se sirven localmente con `font-display: swap`. Solo Inter se precarga. Las variantes del hero se seleccionan con `picture` y `srcset`. La galería prepara sus imágenes a 240 px de la vista y mantiene miniaturas HTML para navegación con JavaScript desactivado. Services carga las fotos adicionales durante la interacción. El visor y los carruseles decodifican antes del cambio de foto.

El sitio estático usa enlaces directos a WhatsApp y Google Maps y destinos nativos para teléfono y correo. Se comprobó que las cuatro páginas no generan solicitudes a terceros al cargarse. El código del sitio no utiliza cookies, almacenamiento web, formularios, analítica ni contenido incrustado. WhatsApp y Maps aplican sus propias políticas al abrirlos. Queda por confirmar la información de privacidad del alojamiento definitivo y el tratamiento de los datos que la empresa reciba por esos canales.

## Validación de entrega

La compilación de entrega se revisó en Chromium a 1440, 768, 390 y 320 px. La matriz de 16 combinaciones pasó las reglas WCAG A y AA ejecutadas por axe. Se verificaron el teclado y el foco, la preferencia de movimiento reducido, los carruseles, los filtros, el visor y su respaldo sin JavaScript, los gestos a 390 y 320 px, la redirección de About y los destinos de contacto. Los canales externos se comprobaron por sus destinos.

`npm run format:check`, `npm run check`, `tsc --noEmit` y `npm run build` completaron correctamente. `npm audit --omit=dev` señaló cuatro entradas moderadas en la cadena de Astro, SVGO y su analizador CSS. La corrección automática propuesta cambia la versión mayor de Astro, por lo que queda pendiente una actualización compatible.

Lighthouse 13.8.0 en el build local dio 100 en accesibilidad, buenas prácticas y SEO en las cuatro páginas y los dos perfiles. En rendimiento móvil, Home obtuvo 94, Services 97, Our Work 99 y Contact Us 100. Las cuatro páginas obtuvieron 100 en escritorio.

El cliente debe confirmar el dominio final y la procedencia y agrupación de las fotografías por proyecto.
