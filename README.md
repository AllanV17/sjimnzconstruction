# Sjimnz Construction LLC

Sitio estático en inglés para presentar los servicios de remodelación residencial y el trabajo de Sjimnz Construction LLC.

| Página     | Ruta         | Contenido                                                                     |
| ---------- | ------------ | ----------------------------------------------------------------------------- |
| Home       | `/`          | Presentación, servicios, equipo y solicitud de presupuesto                    |
| Services   | `/services/` | Renovaciones de cocinas y baños, acabados interiores, revestimientos y suelos |
| Our Work   | `/our-work/` | Empresa, liderazgo, galería y proceso de trabajo                              |
| Contact Us | `/contact/`  | Contacto directo por teléfono y correo, dirección en Google Maps y horarios   |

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
npm run build
npm run preview
```

## Publicación y continuidad

Cada push a `main` activa el flujo de GitHub Actions que compila el sitio y publica el resultado de `dist/` en GitHub Pages. [Flujo de despliegue](.github/workflows/deploy.yml) · [Sitio publicado](https://allanv17.github.io/sjimnzconstruction/)

Astro genera la página de error en `dist/404.html`. GitHub Pages la detecta en la raíz del artefacto publicado. Para publicar en la raíz del dominio en Apache, compilar con `base: '/'` y el `site` de producción, y configurar `ErrorDocument 404 /404.html` en el sitio virtual o en el `.htaccess` existente si admite la directiva. Apache usará el documento internamente y conservará el estado HTTP 404. Después de publicar, comprobar una ruta inexistente anidada y verificar que devuelve ese estado con la página personalizada.

Al confirmar el dominio definitivo, actualizar `site` y `base` en `astro.config.mjs` y verificar el canonical, Open Graph, JSON-LD, `sitemap.xml` y `robots.txt` en el host. La ruta de proyecto actual sirve el sitemap bajo el prefijo. La raíz del host gobierna `robots.txt`.

La arquitectura compartida, la procedencia de las fotografías y la decisión de sustituir el formulario por enlaces de contacto directo están documentados en el [contexto del proyecto](PROJECT_CONTEXT.md).
