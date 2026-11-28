// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // la pagina campagna è stata tolta il 28/11/2026 su richiesta di Jacopo: chi ha il vecchio indirizzo arriva alla home
  redirects: { '/campagna': '/' },
});
