# drones.org.bo

Versión estática de [drones.org.bo](https://drones.org.bo), migrada desde WordPress (tema Divi) a [Astro](https://astro.build) + Tailwind CSS.

## Comandos

| Comando        | Acción                                         |
| :------------- | :--------------------------------------------- |
| `pnpm install` | Instala dependencias                           |
| `pnpm dev`     | Servidor de desarrollo en `localhost:4321`     |
| `pnpm build`   | Genera el sitio en `./dist/`                   |
| `pnpm preview` | Previsualiza la versión generada               |

## Contenido

- Página única: `src/pages/index.astro` (logo, título y logos de organizaciones aliadas con sus enlaces).
- Imágenes en `public/images/logos/`, convertidas a WebP con `scripts/optimize-images.mjs` a partir de los originales de WordPress.

## Despliegue

`.github/workflows/deploy.yml` publica en GitHub Pages en cada push a `main`.
