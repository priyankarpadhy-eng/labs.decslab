import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const SUBPAGE_META = [
  {
    route: 'privacy',
    title: 'Privacy Policy — labs.decslab',
    description: 'Privacy Policy for labs.decslab (labs.decslab.in). Contact dev@decslab.in for privacy inquiries.',
  },
  {
    route: 'terms',
    title: 'Terms of Service — labs.decslab',
    description: 'Terms of Service for labs.decslab (labs.decslab.in) software and applications.',
  },
  {
    route: 'support',
    title: 'Support — labs.decslab',
    description: 'Get direct support for labs.decslab apps and software at dev@decslab.in.',
  },
];

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Generates dedicated HTML files at dist/privacy/index.html, dist/terms/index.html,
      // and dist/support/index.html so direct visits and refreshes work on any static host.
      {
        name: 'generate-subpage-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const indexHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexHtmlPath)) {
            return;
          }
          const template = fs.readFileSync(indexHtmlPath, 'utf-8');
          for (const page of SUBPAGE_META) {
            const customized = template
              .replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
              .replace(
                /<meta name="description" content=".*?" \/>/,
                `<meta name="description" content="${page.description}" />`
              )
              .replace(
                /<meta property="og:title" content=".*?" \/>/,
                `<meta property="og:title" content="${page.title}" />`
              )
              .replace(
                /<meta property="og:description" content=".*?" \/>/,
                `<meta property="og:description" content="${page.description}" />`
              );
            const routeDir = path.join(distDir, page.route);
            fs.mkdirSync(routeDir, {recursive: true});
            fs.writeFileSync(path.join(routeDir, 'index.html'), customized, 'utf-8');
          }
        },
      },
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
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react', 'react-router-dom'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
