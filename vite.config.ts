import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const EXCLUDED_PUBLIC_FILES = [
  'bougainvilla video.mp4',
  'media/bougainvilla video.mp4.MOV',
];

function excludeUnusedPublicAssets(): Plugin {
  let outDir = 'dist';
  return {
    name: 'exclude-unused-public-assets',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = decodeURIComponent((req.url ?? '').split('?')[0]);
        if (EXCLUDED_PUBLIC_FILES.some((rel) => urlPath.endsWith(`/${rel}`))) {
          res.statusCode = 404;
          res.end('Not found');
          return;
        }
        next();
      });
    },
    closeBundle() {
      for (const rel of EXCLUDED_PUBLIC_FILES) {
        const target = path.join(outDir, rel);
        if (fs.existsSync(target)) {
          fs.rmSync(target, { force: true });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), excludeUnusedPublicAssets()],
  base: process.env.VERCEL ? '/' : '/Bougainvillea-Tree/',
});
