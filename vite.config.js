import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
// IMPORTANT FOR GITHUB PAGES:
// Set `base` to '/<your-github-repo-name>/' so CSS and JS assets load properly.
// Example: If your repo URL is https://github.com/Marco5-git/marco-gallardo-portfolio
// then base should be '/marco-gallardo-portfolio/'.
export default defineConfig({
  plugins: [react()],
  base: '/marco-gallardo-portfolio/',
});
