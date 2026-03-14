// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  // Replace 'username' with your GitHub username
  site: 'https://medusaalfonso.github.io',

  // Replace 'repo-name' with your repository name (e.g., /portfolio)
  base: '/jebali-ahmed-dev',

  adapter: cloudflare()
});