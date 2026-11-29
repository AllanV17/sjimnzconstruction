# Sjimnz Construction LLC

Sitio estático en inglés para presentar los servicios de remodelación residencial de Sjimnz Construction LLC. La versión aprobada para la presentación de avances del 27 de noviembre de 2026 incluye cuatro páginas.

| Página | Ruta | Contenido |
| --- | --- | --- |
| Home | `/` | Presentación, servicios, equipo, selección de trabajos y solicitud de presupuesto |
| About | `/about/` | Empresa, dirección y proceso de trabajo |
| Services | `/services/` | Renovaciones de cocinas y baños, acabados interiores, revestimientos y suelos |
| Contact Us | `/contact/` | Teléfono, correo, dirección, horarios y formulario que prepara un borrador de correo |

## Desarrollo local

Las cuatro páginas usan los logotipos y favicon oficiales de `public/images/brand/`. La cabecera del Home y el pie usan el logotipo blanco. Las cabeceras interiores usan el principal en color. La paleta actual, Inter e IBM Plex Mono se conservan provisionalmente, pendientes de validación del cliente. Las dimensiones por ancho de pantalla y las excepciones al manual figuran en el [contexto del proyecto](PROJECT_CONTEXT.md#identidad-corporativa-del-29-de-noviembre-de-2026).

El proyecto utiliza Astro, TypeScript y CSS nativo. Requiere Node.js 22.23.4 o superior y npm 9.6.5 o superior.

```sh
npm ci
npm run dev
```

Para revisar la compilación estática, ejecutar los siguientes comandos y abrir la dirección de vista previa que indica Astro. La ruta base local y pública es `/sjimnzconstruction/`.

```sh
npm run build
npm run preview
```

## Publicación y continuidad

Cada push a `main` activa el flujo de GitHub Actions que compila el sitio y publica el resultado de `dist/` en GitHub Pages. [Flujo de despliegue](.github/workflows/deploy.yml) · [Sitio publicado](https://allanv17.github.io/sjimnzconstruction/)

La arquitectura compartida, la procedencia de las fotografías y el alcance provisional del formulario están documentados en el [contexto del proyecto](PROJECT_CONTEXT.md).
