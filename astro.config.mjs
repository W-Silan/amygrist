import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://amygrist.com',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    // Amygrist remains noindex on the Worker preview, so don't publish URLs in a sitemap.
    sitemap({ filter: () => false }),
  ],
});
