import jsconfigPaths from 'vite-jsconfig-paths';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), jsconfigPaths()],
  build: { outDir: 'build' },
});
