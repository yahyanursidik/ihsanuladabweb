import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const google = fontProviders.google();

export default defineConfig({
  // The bare domain redirects here, so canonical and hreflang URLs must use www.
  site: 'https://www.ihsanuladab.or.id',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en', 'ar'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap()],
  fonts: [
    { provider: google, name: 'Newsreader', cssVariable: '--font-newsreader', weights: [500, 600, 700], styles: ['normal'], subsets: ['latin', 'latin-ext'], fallbacks: ['Georgia', 'serif'] },
    { provider: google, name: 'IBM Plex Sans', cssVariable: '--font-plex-sans', weights: [400, 500, 600, 700], styles: ['normal'], subsets: ['latin', 'latin-ext'], fallbacks: ['Arial', 'sans-serif'] },
    { provider: google, name: 'IBM Plex Mono', cssVariable: '--font-plex-mono', weights: [500, 600], styles: ['normal'], subsets: ['latin'], fallbacks: ['monospace'] },
    { provider: google, name: 'Amiri', cssVariable: '--font-amiri', weights: [700], styles: ['normal'], subsets: ['arabic', 'latin'], fallbacks: ['serif'] },
    { provider: google, name: 'IBM Plex Sans Arabic', cssVariable: '--font-plex-arabic', weights: [400, 600, 700], styles: ['normal'], subsets: ['arabic', 'latin'], fallbacks: ['sans-serif'] },
  ],
});
