import { defineConfig } from 'astro/config';

// La landing y el catálogo comparten dominio y base de rutas.
export default defineConfig({
  site: 'https://catertracksas.co',
  base: '/',
  server: {
    host: true,
  },
});
