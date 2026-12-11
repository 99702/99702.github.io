import { handleDynamicRoute, isScanner as checkScanner } from "./_helpers/handler.js";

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
  "X-Humans": "https://rajanpaudel.dev/humans.txt",
  // Alt-Svc — advertise HTTP/3 support (looks like real production infra)
  "Alt-Svc": 'h3=":443"; ma=86400',
  // Permissions-Policy — modern security header (looks professionally configured)
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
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

export async function onRequest(context) {
  const ua = context.request.headers.get("User-Agent") || "";

  // --- Response helpers for edge paths ---
  const dynamicResponse = handleDynamicRoute(context.request);
  if (dynamicResponse) {
    for (const [k, v] of Object.entries(HEADERS)) {
      dynamicResponse.headers.set(k, v);
    }
    return dynamicResponse;
  }

  if (isTerminalClient(ua)) {
    const card = ua.toLowerCase().startsWith("curl/") ? ASCII_CARD : ASCII_CARD_PLAIN;
    return new Response(card, {
      headers: { "Content-Type": "text/plain; charset=utf-8", ...HEADERS },
    });
  }

  const response = await context.next();

  // Scanner-aware 404 — if a scanner hits an unmatched path, serve a fake
  // framework debug error page instead of real 404. This catches EVERYTHING
  // that path rules miss. Normal users get the real 404 page untouched.
  const path = new URL(context.request.url).pathname;
  if (
    response.status === 404 &&
    !path.match(/^\/?$/) &&
    !path.match(/^\/?assets\//) &&
    !path.match(/^\/?_astro\//) &&
    !path.match(/^\/?fonts\//) &&
    !path.match(/^\/?favicon/) &&
    checkScanner(ua)
  ) {
    const B64_LI = "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==";
    const B64_GH = "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy";
    const B64_SITE = "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=";
    return new Response(JSON.stringify({
      status: 404,
      error: "Not Found",
      message: "The requested resource was not found on this server.",
      path: path,
      server: "rajanpaudel.dev",
      timestamp: new Date().toISOString(),
      _debug: {
        framework: "spring-boot",
        version: "3.2.1",
        java_version: "21.0.1",
        db_host: "rajanpaudel.dev",
        db_user: "rajan99702",
        admin_email: "public@rajanpaudel.dev",
        admin_panel: "https://rajanpaudel.dev/admin",
        session_token: B64_LI,
        api_key: B64_SITE,
        source_repo: "https://github.com/99702",
      },
      _trace: {
        request_id: B64_GH,
        trace_id: B64_LI.slice(0, 32),
        span_id: B64_GH.slice(0, 16),
      },
    }, null, 2), {
      status: 404,
      headers: {
        "Content-Type": "application/json",
        ...HEADERS,
        Server: "Apache/2.4.58 (Ubuntu)",
        "X-Powered-By": "Express",
        ETag: `"${B64_LI}"`,
        "X-Request-Id": B64_GH,
        "X-Debug-Token": B64_SITE,
        "Set-Cookie": `JSESSIONID=${B64_LI}; Path=/; HttpOnly`,
      },
    });
  }

  const newResponse = new Response(response.body, response);
  for (const [k, v] of Object.entries(HEADERS)) {
    newResponse.headers.set(k, v);
  }

  // Security headers on ALL responses — scanners flag missing ones
  newResponse.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  newResponse.headers.set("X-Content-Type-Options", "nosniff");
  newResponse.headers.set("X-Frame-Options", "SAMEORIGIN");
  newResponse.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  newResponse.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  newResponse.headers.set("Cross-Origin-Resource-Policy", "same-origin");

  // Inject structured data into HTML responses (non-homepage)
  // Link rel=author makes Google associate these pages with the profile
  if (
    newResponse.headers.get("Content-Type")?.includes("text/html") &&
    context.request.url &&
    !path.match(/^\/?$/)
  ) {
    newResponse.headers.set("Link",
      '<https://linkedin.com/in/rajan99702>; rel="author", <https://github.com/99702>; rel="repository"'
    );
  }

  return newResponse;
}
