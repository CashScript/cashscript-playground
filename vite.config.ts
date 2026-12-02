import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // cashc resolves contract imports with `path`; Next polyfilled it implicitly.
      // `fs` and `url` are only used by compileFile and stay externalized by Vite.
      path: 'path-browserify',
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5 still relies on deprecated Sass features; silence its noise.
        quietDeps: true,
        silenceDeprecations: ['import'],
      },
    },
  },
});
