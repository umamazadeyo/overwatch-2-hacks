import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';

export default defineConfig({
  site: 'https://overwatch2hacks.com',
  trailingSlash: 'always',
  redirects: {
    '/cheats/': '/products/overwatch-2-cheats/',
    '/cheats/lite/': '/products/overwatch-2-cheats/',
    '/cheats/pro/': '/products/overwatch-2-cheats/',
    '/cheats/elite/': '/products/overwatch-2-cheats/elite/',
    '/cheats/compare/': '/blog/overwatch-2-hacks-complete-product-comparison/',
    '/blog/aimbot-menu/': '/blog/overwatch-2-aimbot-comparing-options/',
    '/blog/player-esp-gallery/': '/blog/overwatch-2-esp-exploring-features/',
    '/blog/pc-product-comparison/': '/blog/overwatch-2-hacks-complete-product-comparison/',
    '/blog/havana-payload-preview/': '/blog/overwatch-2-wallhack-product-features/',
    '/contact/': '/support/',
    '/products/overwatch-2-cheats/ugc/': '/products/overwatch-2-cheats/',
    '/products/overwatch-2-cheats/unlock-all/': '/products/overwatch-2-cheats/',
    '/products/overwatch-2-cheats/account-recovery/': '/products/overwatch-2-cheats/',
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: { polyfill: false },
    },
  },
  build: {
    inlineStylesheets: 'always',
  },
});
