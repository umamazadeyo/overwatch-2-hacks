#!/usr/bin/env node
/**
 * Production build with PUBLIC_SITE_ORIGIN pinned to https://overwatch2hacks.com (never workers.dev).
 */
import { spawnSync } from 'node:child_process';
import process from 'node:process';

const PRODUCTION_ORIGIN = 'https://overwatch2hacks.com';

const requested = process.env.PUBLIC_SITE_ORIGIN?.replace(/\/$/, '');
if (requested?.includes('workers.dev')) {
  console.error('PUBLIC_SITE_ORIGIN must not use workers.dev');
  process.exit(1);
}

const env = {
  ...process.env,
  PUBLIC_SITE_ORIGIN: requested || PRODUCTION_ORIGIN,
};

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    env,
    stdio: 'inherit',
    ...options,
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run('npx', ['astro', 'build'], { shell: process.platform === 'win32' });
run(process.execPath, ['scripts/prune-dist-images.mjs']);
run(process.execPath, ['scripts/finalize-sitemap.mjs']);