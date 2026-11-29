import { sites } from '@openai/sites-vite-plugin';
import tailwindcss from '@tailwindcss/postcss';
import vinext from 'vinext';
import { existsSync, statSync } from 'node:fs';
import { defineConfig } from 'vite';
import hostingConfig from './.openai/hosting.json';

const SITE_CREATOR_PLACEHOLDER_DATABASE_ID =
  '00000000-0000-4000-8000-000000000000';

const { d1, r2 } = hostingConfig;
const personalCloudflare = process.env.DEPLOY_TARGET === 'cloudflare';

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === 'seatbelt';

const localBindingConfig = {
  main: 'vinext/server/fetch-handler',
  compatibility_flags: ['nodejs_compat'],
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: 'site-creator-d1',
          database_id: SITE_CREATOR_PLACEHOLDER_DATABASE_ID,
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: 'site-creator-r2',
        },
      ]
    : [],
};

export default defineConfig(async () => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= 'false';
  process.env.WRANGLER_LOG_PATH ??= '.wrangler/logs';
  process.env.MINIFLARE_REGISTRY_PATH ??= '.wrangler/registry';

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import('@cloudflare/vite-plugin');

  return {
    define: {
      // Scheduled guides are released by build date (lib/guides.ts).
      __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
      'process.env.SITE_INDEXABLE': JSON.stringify(
        process.env.SITE_INDEXABLE ?? 'false',
      ),
      // The asset binding streams the DMG without a Content-Length header; the
      // Worker needs the size to keep browser download progress when counting.
      'process.env.DMG_BYTES': JSON.stringify(
        String(
          existsSync('public/ClearDisk.dmg')
            ? statSync('public/ClearDisk.dmg').size
            : 0,
        ),
      ),
    },
    css: { postcss: { plugins: [tailwindcss()] } },
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
    plugins: [
      vinext(),
      ...(personalCloudflare ? [] : [sites()]),
      cloudflare({
        viteEnvironment: { name: 'rsc', childEnvironments: ['ssr'] },
        config: personalCloudflare
          ? {
              ...localBindingConfig,
              main: './worker/index.ts',
              assets: {
                binding: 'ASSETS',
                run_worker_first: [
                  '/__public_pages/*',
                  '/ClearDisk.dmg',
                  '/analytics',
                  '/api/analytics',
                ],
              },
              durable_objects: {
                bindings: [
                  { name: 'DOWNLOAD_METRICS', class_name: 'DownloadMetrics' },
                ],
              },
              migrations: [
                {
                  tag: 'download-metrics-v1',
                  new_sqlite_classes: ['DownloadMetrics'],
                },
              ],
              kv_namespaces: [
                { binding: 'LICENSES', id: 'c73aeb1e1928447780447d9ce14652dd' },
              ],
              send_email: [{ name: 'EMAIL' }],
              name: 'cleardisk-website',
              account_id: '449c51af2c638c0c3c88493d6175228b',
              compatibility_date: '2026-05-22',
              workers_dev: false,
              preview_urls: false,
              routes: [{ pattern: 'cleardisk.app', custom_domain: true }],
              vars: { SITE_ORIGIN: 'https://cleardisk.app' },
            }
          : localBindingConfig,
      }),
    ],
  };
});
