import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Relative base: the same build works on GitHub Pages (/3205/) and at a domain root.
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Kurs · USD ⇄ RUB converter',
        short_name: 'Kurs',
        description: 'Type “15 usd in rub” and get the answer at today’s Central Bank of Russia rate.',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#101214',
        theme_color: '#0f766e',
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml' },
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        runtimeCaching: [
          {
            // The last loaded rate stays available offline.
            urlPattern: ({ url }) => url.hostname === 'www.cbr-xml-daily.ru',
            handler: 'NetworkFirst',
            options: { cacheName: 'cbr-rates', networkTimeoutSeconds: 5, expiration: { maxEntries: 5, maxAgeSeconds: 7 * 86400 } },
          },
        ],
      },
    }),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
