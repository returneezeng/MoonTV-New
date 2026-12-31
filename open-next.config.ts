import { defineCloudflareConfig } from '@opennextjs/cloudflare';

const config = {
  ...defineCloudflareConfig({}),
  // Avoid recursion: `pnpm build` may invoke OpenNext on Cloudflare builds,
  // so OpenNext must call the plain Next.js build script instead.
  buildCommand: 'pnpm build:next',
};

export default config;
