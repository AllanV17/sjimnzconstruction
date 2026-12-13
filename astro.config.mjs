import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Update both values if the site moves from the GitHub Pages project path.
  site: 'https://allanv17.github.io',
  base: '/sjimnzconstruction',
  trailingSlash: 'always',
});
