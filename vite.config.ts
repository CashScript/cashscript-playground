import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { readFileSync } from 'node:fs'

const monacoVersion: string = JSON.parse(
  readFileSync(new URL('./node_modules/monaco-editor/package.json', import.meta.url), 'utf8'),
).version

export default defineConfig({
  plugins: [react()],
  define: {
    // Monaco is loaded from a CDN at runtime; keep it on the same version as the installed types.
    __MONACO_VERSION__: JSON.stringify(monacoVersion),
  },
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
})
