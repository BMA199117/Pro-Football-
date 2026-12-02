import { defineConfig, loadEnv, type Plugin } from 'vite'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// BASE_PATH is set by the GitHub Pages workflow (e.g. "/Pro-Football-/").
const base = process.env.BASE_PATH || '/'

/** Swap src/content-source.ts (full library) for src/content-source.paywall.ts (catalog only). */
function paidContent(): Plugin {
  const full = fileURLToPath(new URL('./src/content-source.ts', import.meta.url))
  const paid = fileURLToPath(new URL('./src/content-source.paywall.ts', import.meta.url))
  return {
    name: 'paid-content',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (!/content-source$/.test(source) || !importer) return null
      const r = await this.resolve(source, importer, { ...options, skipSelf: true })
      return r && r.id === full ? paid : null
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  // Paid version: a production build with a server ships only the drill catalog (VITE_PAYWALL=0 turns it off).
  const paywall = command === 'build' && !!env.VITE_SUPABASE_URL && env.VITE_PAYWALL !== '0'
  return {
  base,
  plugins: [
    paywall && paidContent(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // let robots.txt / sitemap.xml / og.png load as files, not as the app
      workbox: {
        navigateFallbackDenylist: [/\.(xml|txt|png)$/, /^\/api\//],
        // offline on the pitch: the whole app (drills, drawings, animations, PDF tools) is precached
        globPatterns: ['**/*.{js,css,html,svg,webmanifest}'],
        // the PDF tools are for the admin panel only
        globIgnores: ['**/pdf.worker*', '**/pdf-*.js', '**/pdf.min*'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          { urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/, handler: 'StaleWhileRevalidate', options: { cacheName: 'google-fonts-css' } },
          { urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/, handler: 'CacheFirst',
            options: { cacheName: 'google-fonts', expiration: { maxEntries: 30, maxAgeSeconds: 365 * 24 * 3600 }, cacheableResponse: { statuses: [0, 200] } } },
          // pictures uploaded by the admin (Supabase Storage); videos stay online-only
          { urlPattern: /^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/.*\.(png|jpe?g|webp|gif|svg)$/i, handler: 'CacheFirst',
            options: { cacheName: 'media-images', expiration: { maxEntries: 200, maxAgeSeconds: 90 * 24 * 3600 }, cacheableResponse: { statuses: [0, 200] } } },
        ],
      },
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Pro Football',
        short_name: 'Pro Football',
        description: "Futbol murabbiylari uchun mashg'ulot ilovasi",
        lang: 'uz',
        theme_color: '#0F4A33',
        background_color: '#F3F6F2',
        display: 'standalone',
        start_url: base,
        scope: base,
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }
        ]
      }
    })
  ]
}
})
