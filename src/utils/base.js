// Astro's `import.meta.env.BASE_URL` does NOT include a trailing slash
// unless you add one to `base` in astro.config.mjs. Every page in this
// project was concatenating `${base}${slug}` directly, which produced
// broken URLs like "/products.catertrackajuste" (missing the "/").
// Normalizing it once, here, fixes every link in the catalog at once.
export const base = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

// `public/index.html` es la landing del mismo sitio y se sirve en la raíz
// tanto en desarrollo como en producción.
export const landingBase = '/';
