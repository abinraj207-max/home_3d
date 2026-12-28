import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function rootPagesSyncPlugin() {
  let isBuild = false;
  return {
    name: 'root-pages-sync',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url?.startsWith('/?')) {
          req.url = '/entry.html';
        }
        next();
      });
    },
    closeBundle() {
      if (!isBuild) return;
      const rootDir = process.cwd();
      const distDir = path.join(rootDir, 'dist');
      const builtEntry = path.join(distDir, 'entry.html');
      if (!fs.existsSync(builtEntry)) return;

      // Ensure dist/index.html exists for Actions workflow too
      fs.copyFileSync(builtEntry, path.join(distDir, 'index.html'));
      // Sync compiled index.html, assets/, images/ to repo root so branch-based GitHub Pages works too!
      fs.copyFileSync(builtEntry, path.join(rootDir, 'index.html'));

      for (const folder of ['assets', 'images']) {
        const srcFolder = path.join(distDir, folder);
        const dstFolder = path.join(rootDir, folder);
        if (fs.existsSync(srcFolder)) {
          fs.rmSync(dstFolder, { recursive: true, force: true });
          fs.cpSync(srcFolder, dstFolder, { recursive: true });
        }
      }
      fs.writeFileSync(path.join(rootDir, '.nojekyll'), '');
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [rootPagesSyncPlugin(), react()],
  build: {
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      input: 'entry.html',
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'three-vendor': ['three']
        }
      }
    }
  },
  server: {
    host: true,
    port: 5173,
    open: false
  }
});
