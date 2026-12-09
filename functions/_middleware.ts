interface MiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

const CSP_HEADER =
  "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://cloudflareinsights.com; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'; upgrade-insecure-requests";

const GLOBAL_SECURITY_HEADERS: ReadonlyArray<[string, string]> = [
  ['X-Content-Type-Options', 'nosniff'],
  ['X-Frame-Options', 'SAMEORIGIN'],
  ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()'],
  ['Content-Security-Policy', CSP_HEADER],
];

/**
 * Cloudflare Pages 全局中间件：
 * 1. 强制将所有非本地的 HTTP 请求以 301 重定向至 HTTPS，消除 HTTP 页面混载 HTTPS 资源问题；
 * 2. 因为 Cloudflare Pages Functions 拦截响应时不会自动合并 _headers，此处显式附加完整严格安全头与 noindex 策略。
 */
export const onRequest = async (context: MiddlewareContext): Promise<Response> => {
  const url = new URL(context.request.url);
  const cfVisitor = context.request.headers.get('cf-visitor') ?? '';
  const xForwardedProto = (context.request.headers.get('x-forwarded-proto') ?? '').toLowerCase();
  const isLocalHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  const isCfHttps =
    cfVisitor.includes('"scheme":"https"') || xForwardedProto === 'https';
  const isHttp =
    !isCfHttps &&
    (url.protocol === 'http:' ||
      cfVisitor.includes('"scheme":"http"') ||
      xForwardedProto === 'http');

  if (isHttp && !isLocalHost) {
    url.protocol = 'https:';
    return new Response(null, {
      status: 301,
      headers: {
        Location: url.toString(),
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  const response = await context.next();
  const headers = new Headers(response.headers);

  for (const [key, value] of GLOBAL_SECURITY_HEADERS) {
    if (!headers.has(key)) {
      headers.set(key, value);
    }
  }

  if (
    url.pathname.startsWith('/go/') ||
    url.pathname === '/go' ||
    url.pathname === '/seo-audit.json' ||
    url.pathname === '/tracking-schema.json'
  ) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  if (url.pathname.startsWith('/go/') || url.pathname === '/go') {
    headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
