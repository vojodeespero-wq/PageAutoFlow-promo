// @ts-check
import { defineConfig } from 'astro/config';
import { syncDesignTokens } from './scripts/sync-design-tokens.mjs';
import path from 'path';

// 起動時に一度同期を実行
syncDesignTokens();

// DESIGN.md の変更を監視して自動同期する Astro Integration
const designTokensIntegration = () => ({
  name: 'design-tokens-watcher',
  hooks: {
    'astro:server:setup': ({ server }) => {
      const designMdPath = path.resolve('DESIGN.md');
      server.watcher.add(designMdPath);
      server.watcher.on('change', (filePath) => {
        if (filePath.endsWith('DESIGN.md')) {
          syncDesignTokens();
          server.config.logger.info('🎨 DESIGN.md が変更されました。デザイントークンを同期しました。');
        }
      });
    }
  }
});

// https://astro.build/config
export default defineConfig({
  integrations: [designTokensIntegration()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
