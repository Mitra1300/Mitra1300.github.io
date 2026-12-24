// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // la pagina campagna è stata tolta il 28/11/2026 su richiesta di Jacopo: dal 24/12/2026 la campagna sta in «Dove siamo», e chi ha il vecchio indirizzo arriva lì
  redirects: { '/campagna': '/dove-siamo' },
});
