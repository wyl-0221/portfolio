import { defineConfig, loadEnv } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { projects } from './data/projects.ts';

function pagesEntries(): Plugin {
  let outDir: string;
  return {
    name: 'portfolio-pages-entries',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async writeBundle() {
      const html = await readFile(resolve(outDir, 'index.html'), 'utf8');
      const routes = ['index', 'lab', 'about', ...projects.map(({ slug }) => `projects/${slug}`)];
      await Promise.all([
        writeFile(resolve(outDir, '404.html'), html),
        ...routes.map(async (route) => {
          const folder = resolve(outDir, route);
          await mkdir(folder, { recursive: true });
          await writeFile(resolve(folder, 'index.html'), html);
        }),
      ]);
    },
  };
}

export default defineConfig(({ mode }) => {
  const pages = process.env.PORTFOLIO_GITHUB_PAGES === 'true';
  const basePath = process.env.PORTFOLIO_PAGES_BASE?.replace(/^\/+|\/+$/g, '');
  const base = basePath ? `/${basePath}/` : '/';
  const value = loadEnv(mode, process.cwd()).VITE_SITE_URL?.trim();
  const origin = value ? new URL(value) : undefined;
  if (origin && (origin.protocol !== 'https:' || origin.pathname !== '/' ||
    origin.search || origin.hash || origin.username || origin.password)) {
    throw new Error('VITE_SITE_URL must be the public HTTPS origin.');
  }
  return {
    base,
    plugins: [react(), ...(pages ? [pagesEntries()] : []), {
      name: 'portfolio-share-image',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return origin ? html.replace('content="/social-preview.jpg"', `content="${origin.origin}${base}social-preview.jpg"`) : html;
        },
      },
    }],
  };
});
