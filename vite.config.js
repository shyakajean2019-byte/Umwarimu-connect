import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      includeAssets: [
        'favicon.ico',
        'pwa-192x192.png',
        'pwa-512x512.png'
      ],

      manifest: {
        name: 'Mwarimu Connect',
        short_name: 'Mwarimu',
        description:
          'Urubuga ruhuza abarimu bashaka permutation, akazi n’andi mahirwe.',

        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait-primary',

        background_color: '#ffffff',
        theme_color: '#2563eb',

        lang: 'rw',

        categories: [
          'education',
          'social',
          'productivity'
        ],

        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },

      workbox: {
        cleanupOutdatedCaches: true,
        navigateFallback: '/index.html',

        runtimeCaching: [
          {
            urlPattern: /^https:\/\/.*\.supabase\.co\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'supabase-data',
              networkTimeoutSeconds: 10,
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24
              }
            }
          }
        ]
      },

      devOptions: {
        enabled: true
      }
    })
  ]
});
