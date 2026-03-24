import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Roteamento Híbrido Agressivo: base './' garante que os assets (JS/CSS) 
  // sejam carregados com caminhos relativos, evitando 404 em proxies de preview.
  base: './',
  server: {
    port: 3000,
  }
});
