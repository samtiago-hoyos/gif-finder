import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),

    // Convierte la app en una PWA: genera el manifest y el service worker.
    VitePWA({
      // Cuando publiquemos una versión nueva, el service worker se actualiza solo.
      registerType: 'autoUpdate',

      // Archivos de /public que también se guardan para usarse sin conexión.
      includeAssets: ['favicon.svg', 'apple-touch-icon-180x180.png'],

      // El "carné de identidad" de la app: nombre, colores e íconos.
      manifest: {
        name: 'GifFinder',
        short_name: 'GifFinder',
        description: 'Encuentra el GIF perfecto para cada conversación',
        lang: 'es',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#111b21',
        background_color: '#0b141a',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },

      // Reglas de caché para lo que viene de internet (GIPHY y Google Fonts).
      workbox: {
        runtimeCaching: [
          {
            // Las imágenes de los GIFs: si ya la tenemos guardada, no la volvemos a descargar.
            urlPattern: /^https:\/\/media\d*\.giphy\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'giphy-media',
              expiration: { maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 7 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Las respuestas de la API: primero internet; si no hay, la última guardada.
            urlPattern: /^https:\/\/api\.giphy\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'giphy-api',
              networkTimeoutSeconds: 5,
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // La fuente Poppins.
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
})
