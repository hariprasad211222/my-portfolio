import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function fullReloadOnContextOrData() {
  return {
    name: 'full-reload-on-context-or-data',
    handleHotUpdate({ file, server }) {
      if (file.includes('portfolioData.js') || file.includes('PortfolioContext.jsx')) {
        server.ws.send({ type: 'full-reload', path: '*' });
        return [];
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), fullReloadOnContextOrData()],
  server: {
    port: 4000,
    strictPort: true,
    hmr: {
      overlay: true,
    },
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Clear-Site-Data': '"cache"',
    },
  },
});
