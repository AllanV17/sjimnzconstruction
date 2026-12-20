# Sjimnz Construction LLC

Versión comercial **v1.1.0** del sitio estático en inglés de Sjimnz Construction LLC.

| Página     | Ruta         | Contenido                                                                     |
| ---------- | ------------ | ----------------------------------------------------------------------------- |
| Home       | `/`          | Presentación, servicios, equipo y solicitud de presupuesto                    |
| Services   | `/services/` | Renovaciones de cocinas y baños, acabados interiores, revestimientos y suelos |
| Our Work   | `/our-work/` | Empresa, liderazgo, galería y proceso de trabajo                              |
| Contact Us | `/contact/`  | Contacto directo por teléfono y correo, dirección en Google Maps y horarios   |
| 404        | `/404.html`  | Recuperación de navegación para rutas inexistentes                            |

La ruta anterior `/about/` redirige a `/our-work/`.

## Desarrollo local

Las cuatro páginas usan el logotipo blanco oficial en el Navbar y el Footer, y utilizan los favicons del símbolo blanco. Las cabeceras interiores tienen fondo carbón. El responsable del proyecto aprobó la paleta actual, incluido el terracota. Las dimensiones responsive y las excepciones al manual figuran en el [contexto del proyecto](PROJECT_CONTEXT.md#identidad-corporativa).

El proyecto utiliza Astro, TypeScript y CSS nativo. Requiere Node.js 22.23.4 o superior y npm 9.6.5 o superior.

```sh
npm ci
npm run dev
```

Antes de publicar, ejecutar los siguientes comandos y abrir la dirección de vista previa que indica Astro. La ruta base local y pública es `/sjimnzconstruction/`. `npm run format` aplica Prettier y `npm run check` comprueba los archivos Astro y TypeScript.

```sh
npm run format:check
npm run check
npx tsc --noEmit
npm run build
npm run preview
```

## Despliegue

Cada push a `main` activa el flujo de GitHub Actions que compila el sitio y publica el resultado de `dist/` en GitHub Pages. [Flujo de despliegue](.github/workflows/deploy.yml) · [Sitio publicado](https://allanv17.github.io/sjimnzconstruction/)

Astro genera `404.html` en la raíz de ambos builds. GitHub Pages usa ese archivo para las rutas inexistentes del proyecto. [Documentación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)

Para el dominio comercial, ejecutar `npm run build:production`. La configuración `astro.production.config.mjs` genera `output/production/` con rutas desde `/` y usa `https://www.sjimnzconstruction.com`, donde se verificó el sitio público. El dominio sin `www` también responde. El hosting debe redirigirlo de forma permanente a la variante `www` para unificar la indexación. Si el cliente cambia de dominio, actualizar `site` en esta configuración y regenerar el paquete.

Subir el contenido del build comercial a la raíz web, con `index.html` y `404.html` al mismo nivel. Configurar el documento de error mediante `ErrorDocument 404 /404.html` en Apache o `error_page 404 /404.html;` en Nginx. Una ruta inexistente anidada debe devolver HTTP 404 con la página personalizada y sus recursos deben responder HTTP 200. Comprobar las URL absolutas de canonical, Open Graph y JSON-LD y verificar `/sitemap.xml` y `/robots.txt` tras el despliegue. [Apache](https://httpd.apache.org/docs/2.4/mod/core.html#errordocument) · [Nginx](https://nginx.org/en/docs/http/ngx_http_core_module.html#error_page)

## Mantenimiento

Actualizar las rutas públicas en `src/site-pages.ts`, los datos de contacto en `src/contact.ts` y las fotos de obras en `src/project-photos.ts`. Al cambiar fotografías, revisar su procedencia, texto alternativo, dimensiones y referencias desde la galería y Services. Registrar las imágenes ilustrativas y los resultados de validación en el [contexto del proyecto](PROJECT_CONTEXT.md).
