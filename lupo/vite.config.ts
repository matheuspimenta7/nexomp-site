import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` gera a pasta dist/ para hospedar.
// `npm run build:unico` gera um único HTML com tudo dentro, bom para mandar para alguém abrir.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'unico' ? [viteSingleFile()] : [],
  build: { outDir: mode === 'unico' ? 'dist-unico' : 'dist', target: 'es2022', chunkSizeWarningLimit: 9000 },
}));
