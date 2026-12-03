# CaterTrack

Un solo proyecto [Astro](https://astro.build) y un solo dominio (`catertracksas.co`) para todo el sitio de CaterTrack. Ya no hay landing y catálogo como dos proyectos separados: **todo vive dentro de este repositorio y se construye con un único `npm run build`.**

- **Portada** (`public/index.html`, `public/css/`, `public/js/`, `public/assets/`): página estática con sus estilos, interacciones, imágenes y PDFs.
- **Catálogo** (`src/pages/`): Astro genera la búsqueda y las páginas de categoría, subcategoría y producto.
- **Catálogo** (`src/data/`): las categorías viven en `categorias.js`; los productos están separados por categoría en `productos/`. `catalogo.js` reúne y reexporta esos datos para las páginas y el sitemap. Consulta `GUIA-PRODUCTOS-MANUALES.md` para agregar productos.
- **Componentes** (`src/components/`, `src/layouts/`): piezas compartidas como la estructura del catálogo, filtros y tarjetas de producto.
- **Recursos estáticos** (`public/`): CSS, JavaScript, imágenes, PDFs, videos, `robots.txt`, `sitemap.xml`, `CNAME` y el archivo de verificación de Google.

Astro construye el catálogo y copia la portada estática y los recursos de `public/` a `dist/`. Así la landing y el catálogo salen del mismo build y se publican juntos en la raíz del dominio (`catertracksas.co/tren-de-rodaje/`, `catertracksas.co/ajuste/`, etc.). Los archivos descargables, como PDFs, deben guardarse dentro de `public/`.

Los botones "Buscar repuesto" de la landing page enlazan directamente a las rutas del catálogo.

## Desarrollo

```bash
npm install
npm run dev      # desarrollo local (http://localhost:4321) — sirve la landing Y el catálogo
npm run build    # genera el sitio completo (landing + catálogo) en dist/
npm run preview  # previsualiza el build de producción
```

Para agregar o editar productos y categorías, edita los archivos de `src/data/` (ver `GUIA-PRODUCTOS-MANUALES.md`). Después de agregar productos, puedes regenerar `sitemap.xml` con:

```bash
npm run sitemap
```

Para editar el contenido de la landing, cambia `public/index.html`; para sus estilos, interacciones e imágenes, usa los archivos correspondientes de `public/css/`, `public/js/` y `public/assets/`.

Los catálogos PDF se guardan en `public/assets/pdf/`. Los botones de la landing abren en el visor los catálogos disponibles (rodaje, IPD, KMP y BYG); las demás categorías conservan el PDF de aviso de próxima publicación.

## Cómo publicar

`npm run build` genera en `dist/` el sitio completo y autosuficiente: la landing, el catálogo y todos los archivos estáticos (`robots.txt`, `sitemap.xml`, `CNAME`, etc.). Basta con subir el contenido de `dist/` a donde se sirva el dominio — no hay ningún paso adicional de copiar o combinar carpetas.

### GitHub Pages

El repositorio incluye `.github/workflows/deploy-pages.yml`. Cada push a `main` corre `astro build` (landing + catálogo juntos) y publica el contenido de `dist/` en GitHub Pages.

En GitHub, configura **Settings > Pages > Source** como **GitHub Actions**. No uses `Deploy from a branch`, porque esa opción no ejecuta el build de Astro.

El dominio personalizado (`catertracksas.co`) y la verificación de Google Search Console se mantienen porque sus archivos (`CNAME`, `google93fd54e4acf4bc40.html`) viven dentro de `public/` y por lo tanto se publican en cada build junto con el resto del sitio.
