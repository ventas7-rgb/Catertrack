# Guía para agregar productos y categorías

Esta guía describe cómo agregar o editar productos y categorías en el catálogo **tal como funciona hoy**: no hay HTML por producto, ni carpetas por producto, ni servidor ni panel de administración. Astro genera las páginas automáticamente a partir de los datos en `src/data/`.

> Si ves una versión anterior de esta guía que habla de duplicar carpetas como `tren-de-rodaje/segmento-oruga-prueba/index.html`, ignórala: esa era la arquitectura antes de migrar el catálogo a Astro y ya no aplica. Seguirla generaría archivos HTML sueltos que Astro no usa ni publica.

## Dónde vive todo

- **`src/data/categorias.js`**: categorías, subcategorías y opciones de búsqueda.
- **`src/data/productos/<categoria>.js`**: productos de una categoría; por ejemplo, `tren-de-rodaje.js`.
- **`src/data/productos/index.js`**: reúne los módulos de productos por categoría y exporta el catálogo completo.
- **`src/data/catalogo.js`**: punto de entrada compatible que reexporta categorías y productos; las páginas y el generador del sitemap lo importan desde aquí.
- **`public/index.html`**: portada estática del sitio. Astro la copia junto con sus estilos, scripts e imágenes al generar `dist/`.
- **`src/pages/[categoria]/index.astro`**, **`src/pages/[categoria]/[subcategoria]/index.astro`** y **`src/pages/[categoria]/[subcategoria]/[slug].astro`**: generan las páginas de categoría, subcategoría y detalle. No se editan para agregar un producto; consumen los datos.
- **`src/components/ProductGrid.astro`**: renderiza las tarjetas y la carga progresiva tanto en categorías como en subcategorías.
- **`src/components/MachineSearch.astro`** y **`public/js/machine-filter.js`**: el buscador por máquina/motor dentro de cada listado.

## Agregar un producto nuevo

1. Abre el archivo de la categoría en `src/data/productos/`, por ejemplo `tren-de-rodaje.js`.
2. Agrega el producto al arreglo `productos` exportado por ese archivo:

   ```js
   {
     slug: 'cadena-excavadora-320',       // único, en minúsculas y con guiones
     nombre: 'Cadena excavadora 320',
     categoria: 'tren-de-rodaje',          // debe coincidir con la categoría del archivo
     subcategoria: 'cadena',               // debe coincidir con una subcategoría de esa categoría
     marca: 'CAT',
     aplicaciones: ['CAT 320', 'CAT 320D', 'CAT 320D2'], // modelo de máquina (o de motor, ver abajo)
     descripcion: `Cadena de tren de rodaje compatible con excavadoras CAT 320, 320D y 320D2.
   Fabricada en acero de alta resistencia, tratada térmicamente para soportar condiciones de trabajo pesado.

   Disponible para entrega inmediata. Garantía CaterTrack incluida.`,
     foto: '',               // ruta bajo public/ o URL HTTPS; '' usa la imagen de reemplazo
     disponibilidad: '18',
     referencia: 'Catertrack',
   }
   ```

3. Guarda el archivo. Astro genera automáticamente:
   - La tarjeta del producto en la vista "Todos" de su categoría y en la vista de su subcategoría.
   - Su ficha individual en `/{categoria}/{subcategoria}/{slug}`.
   - Su entrada en el buscador por máquina/motor (usa el campo `aplicaciones`).

No hay que crear ni tocar ningún archivo HTML por producto.

Las imágenes locales deben guardarse en `public/assets/images/products/` y referenciarse desde la raíz del sitio, por ejemplo `/assets/images/products/cadena-320.webp`. También se admiten URLs HTTPS externas; si una imagen externa deja de estar disponible, guárdala localmente y actualiza `foto`. Si no hay foto, deja `foto: ''` para usar la imagen de reemplazo.

### El campo `aplicaciones`

Es lo que usa el buscador (`MachineSearch.astro` / `machine-filter.js`) para filtrar sin revisar cientos de productos uno por uno — conviene llenarlo siempre.

- Para casi todas las categorías: el modelo de **máquina** (ej. `'CAT 320'`).
- Para **"Partes de motor"** (`repuestos-motor`, configurada con `buscarPor: 'motor'` en `categorias.js`): el modelo de **motor** (ej. `'Cummins 6BT'`), porque un mismo motor se monta en varios equipos y no corresponde a una sola máquina.

### La descripción (`descripcion`)

- Se puede escribir con saltos de línea usando comillas invertidas (backticks), como en el ejemplo de arriba — la ficha de producto los respeta.
- En las tarjetas de listado se trunca automáticamente a 2 líneas (CSS `line-clamp`); no hace falta acortarla a mano.

## Agregar o editar una categoría o subcategoría

Edita el arreglo `categorias` en `src/data/categorias.js`:

```js
{
  slug: 'repuestos-motor',
  nombre: 'Partes de motor',
  buscarPor: 'motor', // opcional: 'maquina' (por defecto) o 'motor' — cambia el texto del buscador
  subcategorias: [
    { slug: 'culata', nombre: 'Culata' },
    // ...
  ],
}
```

Al agregar una categoría nueva, crea también su archivo `src/data/productos/<slug>.js` y regístralo en `src/data/productos/index.js`. Usa el mismo slug en los tres lugares: categoría, archivo y campo `categoria` de cada producto.

## Publicar los cambios

```bash
npm run build       # genera el sitemap, todas las páginas y el índice de búsqueda
npm run sitemap     # regenera sitemap.xml manualmente
```

Luego sube los cambios por el flujo normal de GitHub (push a `main`); el workflow de GitHub Actions construye y publica el sitio automáticamente. Ver `README.md` para el detalle del despliegue.
