/* eslint-disable @typescript-eslint/no-require-imports */
const { execSync } = require('child_process');

const isCloudflareBuild =
  process.env.WORKERS_CI === '1' ||
  process.env.CF_PAGES === '1' ||
  process.env.CLOUDFLARE === '1';

const script = isCloudflareBuild ? 'pnpm build:cf' : 'pnpm build:next';

execSync(script, { stdio: 'inherit', env: process.env });
