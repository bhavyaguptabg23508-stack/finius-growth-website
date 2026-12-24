import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about/index.html'),
        whoWeServe: resolve(__dirname, 'who-we-serve/index.html'),
        whatWeDo: resolve(__dirname, 'what-we-do/index.html'),
        insights: resolve(__dirname, 'insights/index.html'),
        contact: resolve(__dirname, 'contact/index.html'),
      },
    },
  },
});
