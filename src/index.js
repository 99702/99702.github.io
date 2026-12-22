import { handleDynamicRoute } from "../functions/_helpers/handler.js";

const ASCII_CARD = `
\x1b[36m+---------------------------------------------------+\x1b[0m
\x1b[36m|\x1b[0m                                                   \x1b[36m|\x1b[0m
\x1b[36m|\x1b[0m    \x1b[1;33mRajan Paudel\x1b[0m                                   \x1b[36m|\x1b[0m
\x1b[36m|\x1b[0m    \x1b[37mSoftware Engineer\x1b[0m                              \x1b[36m|\x1b[0m
\x1b[36m|\x1b[0m                                                   \x1b[36m|\x1b[0m
\x1b[36m+---------------------------------------------------+\x1b[0m
\x1b[36m|\x1b[0m                                                   \x1b[36m|\x1b[0m
\x1b[36m|\x1b[0m    \x1b[90mweb\x1b[0m        rajanpaudel.dev                     \x1b[36m|\x1b[0m
\x1b[36m|\x1b[0m    \x1b[90mgithub\x1b[0m    github.com/99702                     \x1b[36m|\x1b[0m
\x1b[36m|\x1b[0m    \x1b[90mlinkedin\x1b[0m  linkedin.com/in/rajan99702           \x1b[36m|\x1b[0m
\x1b[36m|\x1b[0m    \x1b[90mmail\x1b[0m      rajan99702@proton.me                 \x1b[36m|\x1b[0m
\x1b[36m|\x1b[0m                                                   \x1b[36m|\x1b[0m
\x1b[36m+---------------------------------------------------+\x1b[0m
`;

const ASCII_CARD_PLAIN = `
+---------------------------------------------------+
|                                                   |
|    Rajan Paudel                                   |
|    Software Engineer                              |
|                                                   |
+---------------------------------------------------+
|                                                   |
|    web        rajanpaudel.dev                     |
|    github     github.com/99702                    |
|    linkedin   linkedin.com/in/rajan99702          |
|    mail       rajan99702@proton.me                |
|                                                   |
+---------------------------------------------------+
`;

const HEADERS = {
  "X-Made-By": "Rajan Paudel",
  "X-Linkedin": "https://linkedin.com/in/rajan99702",
  "X-Site": "https://rajanpaudel.dev",
  "X-GitHub": "https://github.com/99702",
  "X-Hiring": "https://linkedin.com/in/rajan99702",
  "X-Resume": "https://rajanpaudel.dev/resume",
};

function isTerminalClient(ua) {
  if (!ua) return false;
  const l = ua.toLowerCase();
  return (
    l.startsWith("curl/") ||
    l.startsWith("wget/") ||
    l.startsWith("httpie/") ||
    l.startsWith("python-requests/") ||
    l.startsWith("python-httpx/") ||
    l.startsWith("go-http-client/") ||
    l.startsWith("powershell/") ||
    l.includes("libcurl") ||
    l.includes("aria2")
  );
}

export default {
  async fetch(request, env) {
    const ua = request.headers.get("User-Agent") || "";

    // Dynamic route responses
    const dynamicResponse = await handleDynamicRoute(request, env);
    if (dynamicResponse) {
      for (const [k, v] of Object.entries(HEADERS)) {
        dynamicResponse.headers.set(k, v);
      }
      return dynamicResponse;
    }

    // Terminal clients get ASCII card
    if (isTerminalClient(ua)) {
      const card = ua.toLowerCase().startsWith("curl/") ? ASCII_CARD : ASCII_CARD_PLAIN;
      return new Response(card, {
        headers: { "Content-Type": "text/plain; charset=utf-8", ...HEADERS },
      });
    }

    // Serve static assets — if not found, redirect to root
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    if (response.status === 404 && url.pathname !== "/") {
      return new Response(null, { status: 302, headers: { Location: `${url.origin}/` } });
    }
    const newResponse = new Response(response.body, response);
    for (const [k, v] of Object.entries(HEADERS)) {
      newResponse.headers.set(k, v);
    }
    return newResponse;
  },

  // Weekly cron — Monday 09:00 UTC (18:00 JST)
  // Summarizes notable visitors from the past week
  async scheduled(event, env, ctx) {
    if (!env.LEADS || !env.VISITORS) return;

    const weekAgo = new Date(Date.now() - 7 * 86400 * 1000).toISOString();
    const result = await env.LEADS.prepare(
      `SELECT country, COUNT(*) as cnt,
              SUM(is_scanner) as scanners,
              SUM(is_ai_crawler) as ai_crawlers
       FROM visits WHERE timestamp > ?
       GROUP BY country ORDER BY cnt DESC LIMIT 20`
    ).bind(weekAgo).all();

    const totalResult = await env.LEADS.prepare(
      "SELECT COUNT(*) as total FROM visits WHERE timestamp > ?"
    ).bind(weekAgo).first();

    const digest = {
      week_ending: new Date().toISOString(),
      total_visits: totalResult?.total || 0,
      by_country: result.results || [],
    };

    await env.VISITORS.put("digest:latest", JSON.stringify(digest, null, 2));
  },
};
