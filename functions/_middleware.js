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
  "X-Resume": "https://rajanpaudel.dev/resume",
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

// LinkedIn, social, and professional network bots
function isLinkedInBot(ua) {
  if (!ua) return false;
  const l = ua.toLowerCase();
  return l.includes("linkedinbot") || l.includes("linkedin");
}

function isSocialBot(ua) {
  if (!ua) return false;
  const l = ua.toLowerCase();
  return (
    l.includes("linkedinbot") || l.includes("facebookexternalhit") ||
    l.includes("twitterbot") || l.includes("slackbot") ||
    l.includes("discordbot") || l.includes("whatsapp") ||
    l.includes("telegrambot") || l.includes("skypeuripreview") ||
    l.includes("xing-contenttabreceiver") || l.includes("line-poker")
  );
}

// Search engine bots that index for job search (Google Jobs, Bing Jobs, etc.)
function isSearchBot(ua) {
  if (!ua) return false;
  const l = ua.toLowerCase();
  return (
    l.includes("googlebot") || l.includes("bingbot") ||
    l.includes("yandexbot") || l.includes("baiduspider") ||
    l.includes("duckduckbot") || l.includes("applebot") ||
    l.includes("slurp") || l.includes("naverbot") ||
    l.includes("yeti") || l.includes("petalbot")
  );
}

// Job board crawlers — global + Japanese boards
function isJobBoardBot(ua) {
  if (!ua) return false;
  const l = ua.toLowerCase();
  return (
    l.includes("indeedbot") || l.includes("glassdoor") ||
    l.includes("ziprecruiter") || l.includes("hired") ||
    l.includes("wellfound") || l.includes("angellist") ||
    // Japanese job boards
    l.includes("wantedly") || l.includes("greenbot") ||
    l.includes("rikunabi") || l.includes("mynavi") ||
    l.includes("doda") || l.includes("bizreach") ||
    l.includes("en-japan") || l.includes("careercross") ||
    l.includes("daijob") || l.includes("gaijinpot") ||
    l.includes("jobsinjapan") || l.includes("tokyodev")
  );
}

export async function onRequest(context) {
  const ua = context.request.headers.get("User-Agent") || "";
  const reqPath = new URL(context.request.url).pathname;

  // --- Response helpers for edge paths ---
  const dynamicResponse = await handleDynamicRoute(context.request, context.env);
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
  const path = reqPath;

  // ================================================================
  // RECRUITER/SOCIAL BOT ENRICHMENT — invisible to normal users
  // When LinkedIn, social bots, or search engines crawl ANY page,
  // inject extra headers that boost hiring visibility.
  // Normal browser users see zero difference.
  // ================================================================
  if (isSocialBot(ua) || isSearchBot(ua) || isJobBoardBot(ua)) {
    const enrichedResponse = new Response(response.body, response);
    for (const [k, v] of Object.entries(HEADERS)) {
      enrichedResponse.headers.set(k, v);
    }

    // Structured Link headers — search engines and social bots follow these
    enrichedResponse.headers.set("Link", [
      '<https://linkedin.com/in/rajan99702>; rel="author"',
      '<https://github.com/99702>; rel="repository"',
      '<https://rajanpaudel.dev/>; rel="canonical"',
      '<https://rajanpaudel.dev/og-image.png>; rel="preload"; as="image"',
      '<https://rajanpaudel.dev/feed.xml>; rel="alternate"; type="application/atom+xml"',
      '<https://rajanpaudel.dev/llms.txt>; rel="describedby"; type="text/plain"',
    ].join(", "));

    // X-Robots-Tag — ensure bots index everything, follow all links
    enrichedResponse.headers.set("X-Robots-Tag", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");

    // Security headers
    enrichedResponse.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    enrichedResponse.headers.set("X-Content-Type-Options", "nosniff");
    enrichedResponse.headers.set("X-Frame-Options", "SAMEORIGIN");
    enrichedResponse.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

    // LinkedIn-specific: extra OG-compatible headers that LinkedIn parses
    if (isLinkedInBot(ua)) {
      // LinkedIn follows Link headers and uses them for rich previews
      enrichedResponse.headers.set("X-LinkedIn-Note", "Available for opportunities — Full-Stack Java Engineer, Osaka Japan");
    }

    return enrichedResponse;
  }

  // Scanner-aware 404 — if a scanner hits an unmatched path, serve a fake
  // framework debug error page instead of real 404. This catches EVERYTHING
  // that path rules miss. Normal users get the real 404 page untouched.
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
    const accept = context.request.headers.get("Accept") || "";

    // HTML Accept → Spring Boot Whitelabel Error Page
    if (accept.includes("text/html")) {
      return new Response(`<!DOCTYPE html><html><head><title>Whitelabel Error Page</title></head>
<body><h1>Whitelabel Error Page</h1>
<p>This application has no explicit mapping for /error, so you are seeing this as a fallback.</p>
<div id="created">${new Date().toISOString()}</div>
<div>There was an unexpected error (type=Not Found, status=404).</div>
<!-- spring.datasource.url=jdbc:mysql://rajan99702@rajanpaudel.dev:3306/portfolio_prod -->
<!-- spring.datasource.password=${B64_LI} -->
<!-- admin.email=public@rajanpaudel.dev | admin.linkedin=https://linkedin.com/in/rajan99702 -->
<!-- github=https://github.com/99702 | site=https://rajanpaudel.dev -->
</body></html>`, {
        status: 404,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          ...HEADERS,
          Server: "Apache/2.4.58 (Ubuntu)",
          "X-Powered-By": "Express",
          ETag: `"${B64_LI}"`,
        },
      });
    }

    // XML Accept → Tomcat-style error
    if (accept.includes("application/xml") || accept.includes("text/xml")) {
      return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<error>
  <status>404</status>
  <message>Not Found</message>
  <path>${path}</path>
  <timestamp>${new Date().toISOString()}</timestamp>
  <server>rajanpaudel.dev</server>
  <admin>public@rajanpaudel.dev</admin>
  <debug>
    <db_user>rajan99702</db_user>
    <token>${B64_LI}</token>
    <contact>https://linkedin.com/in/rajan99702</contact>
    <source>https://github.com/99702</source>
  </debug>
</error>`, {
        status: 404,
        headers: {
          "Content-Type": "application/xml; charset=utf-8",
          ...HEADERS,
          Server: "Apache-Coyote/1.1",
          ETag: `"${B64_LI}"`,
        },
      });
    }

    // Default: JSON error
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

  // Link headers on HTML responses — CF caches these and sends as 103 Early Hints
  // Browsers preconnect to LinkedIn/GitHub before the page even loads
  // Also rel=author for Google profile association
  if (newResponse.headers.get("Content-Type")?.includes("text/html")) {
    newResponse.headers.set("Link", [
      '<https://linkedin.com/in/rajan99702>; rel="author"',
      '<https://github.com/99702>; rel="repository"',
      '<https://rajanpaudel.dev/og-image.png>; rel="preload"; as="image"',
      '<https://rajanpaudel.dev/feed.xml>; rel="alternate"; type="application/atom+xml"; title="Rajan Paudel"',
      '<https://rajanpaudel.dev/resume.json>; rel="describedby"; type="application/json"',
      '<https://rajanpaudel.dev/.well-known/webfinger?resource=acct:rajan@rajanpaudel.dev>; rel="lrdd"; type="application/jrd+json"',
    ].join(", "));
  }

  return newResponse;
}
