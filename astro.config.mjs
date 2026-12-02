import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// O endereco definitivo entra quando o Cloudflare Pages for criado.
// Ate la', este e' o endereco de pre-visualizacao do projeto.
export default defineConfig({
  site: 'https://futuro-proximo.pages.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
