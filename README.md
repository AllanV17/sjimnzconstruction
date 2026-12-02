# Sjimnz Construction LLC

Sitio estático en inglés para presentar los servicios de remodelación residencial de Sjimnz Construction LLC. La versión aprobada para la presentación de avances del 27 de noviembre de 2026 incluye cuatro páginas.

| Página | Ruta | Contenido |
| --- | --- | --- |
| Home | `/` | Presentación, servicios, equipo, selección de trabajos y solicitud de presupuesto |
| About | `/about/` | Empresa, dirección y proceso de trabajo |
| Services | `/services/` | Renovaciones de cocinas y baños, acabados interiores, revestimientos y suelos |
| Contact Us | `/contact/` | Contacto directo por teléfono y correo, dirección en Google Maps y horarios |

## Desarrollo local

Las cuatro páginas usan el logotipo blanco oficial en el Navbar y el Footer, y utilizan los favicons del símbolo blanco. Las cabeceras interiores tienen fondo carbón. El responsable del proyecto aprobó la paleta actual, incluido el terracota. Las dimensiones responsive y las excepciones al manual figuran en el [contexto del proyecto](PROJECT_CONTEXT.md#identidad-corporativa).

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

La arquitectura compartida, la procedencia de las fotografías y la decisión de sustituir el formulario por enlaces de contacto directo están documentados en el [contexto del proyecto](PROJECT_CONTEXT.md).
