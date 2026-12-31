/**
 * 读取 Cloudflare 绑定。
 *
 * Cloudflare Workers（OpenNext）中，对象绑定（D1 / KV / R2 等）只存在于
 * worker 的 env 中，不会出现在 process.env 里；process.env 仅包含文本/密钥
 * 变量。OpenNext 会把当前请求的 Cloudflare context 挂到 globalThis 的
 * Symbol.for('__cloudflare-context__') 上，这里优先从该 context 读取，
 * 再回退到 process.env，以兼容 @cloudflare/next-on-pages 与本地 Node 环境。
 */
export function getCloudflareBinding<T = unknown>(name: string): T | undefined {
  try {
    const context = (
      globalThis as unknown as Record<symbol, { env?: Record<string, unknown> }>
    )[Symbol.for('__cloudflare-context__')];
    const binding = context?.env?.[name];
    if (binding !== undefined && binding !== null) {
      return binding as T;
    }
  } catch {
    // 忽略：非 Cloudflare 环境或 context 不可用
  }

  try {
    const binding = (process.env as Record<string, unknown>)[name];
    if (binding !== undefined && binding !== null) {
      return binding as T;
    }
  } catch {
    // 忽略
  }

  return undefined;
}
