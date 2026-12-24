import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        about: resolve(import.meta.dirname, 'about/index.html'),
        whoWeServe: resolve(import.meta.dirname, 'who-we-serve/index.html'),
        whatWeDo: resolve(import.meta.dirname, 'what-we-do/index.html'),
        insights: resolve(import.meta.dirname, 'insights/index.html'),
        contact: resolve(import.meta.dirname, 'contact/index.html'),
      },
    },
  },
});
