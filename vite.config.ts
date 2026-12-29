import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          // Copy root-level static images & shared scripts referenced dynamically by multi-page HTML files
          if (fs.existsSync(distDir)) {
            const rootFiles = fs.readdirSync(__dirname);
            for (const file of rootFiles) {
              if (/\.(png|jpe?g|webp|svg|ico)$/i.test(file) || /^(ucsi-shared|p2p-shared|news-data)\.(css|js)$/.test(file)) {
                const srcFile = path.resolve(__dirname, file);
                const destFile = path.resolve(distDir, file);
                if (fs.statSync(srcFile).isFile()) {
                  fs.copyFileSync(srcFile, destFile);
                }
              }
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          whoAreWe: path.resolve(__dirname, 'who-are-we.html'),
          governance: path.resolve(__dirname, 'governance.html'),
          programmes: path.resolve(__dirname, 'programmes.html'),
          projects: path.resolve(__dirname, 'projects.html'),
          news: path.resolve(__dirname, 'news.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          join: path.resolve(__dirname, 'join.html'),
          donate: path.resolve(__dirname, 'donate.html'),
          p2pGirls: path.resolve(__dirname, 'p2p-girls.html'),
          p2pAbout: path.resolve(__dirname, 'about.html'),
          p2pHowItWorks: path.resolve(__dirname, 'how-it-works.html'),
          p2pPeerLeaders: path.resolve(__dirname, 'peerleaders.html'),
          p2pOurImpact: path.resolve(__dirname, 'ourimpact.html'),
          p2pGallery: path.resolve(__dirname, 'gallery.html'),
          p2pBringToSchool: path.resolve(__dirname, 'bring-p2p-to-your-school.html'),
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
