import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, type Plugin} from 'vite';

// Lấy tiêu đề, mô tả và ảnh chia sẻ (SEO) từ src/content/site.json (sửa được trên trang /admin).
const SITE_URL = 'https://foxlab.vn';
function seoFromContent(): Plugin {
  return {
    name: 'foxlab-seo-from-content',
    transformIndexHtml(html) {
      const site = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'src/content/site.json'), 'utf8'));
      const esc = (v: string) =>
        String(v ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const abs = (u: string) => (/^https?:\/\//.test(u) ? u : SITE_URL + (u.startsWith('/') ? u : '/' + u));
      return html
        .replaceAll('%SEO_TITLE%', esc(site.seo.title))
        .replaceAll('%SEO_DESCRIPTION%', esc(site.seo.description))
        .replaceAll('%SEO_IMAGE%', esc(abs(site.seo.shareImage || site.logo)))
        .replaceAll('%SITE_URL%', SITE_URL)
        .replaceAll('%LOGO%', esc(site.logo));
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), seoFromContent()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
