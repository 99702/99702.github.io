// ============================================================
// Dynamic Response Handler
//
// Called from the main middleware. Returns a Response if the
// path matches a dynamic route, or null to pass through normally.
// ============================================================

import { ENABLED, PROFILE as P } from "./config.js";
import { matchPath } from "./paths.js";
import { TEMPLATES } from "./templates.js";

// Base64-encoded profile URLs for embedding in headers/cookies
const B64_LINKEDIN = "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==";
const B64_GITHUB = "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy";
const B64_SITE = "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=";

// Known scanner/security tool User-Agents
const SCANNER_UA_PATTERNS = [
  "nmap", "nikto", "nuclei", "sqlmap", "dirbuster", "gobuster",
  "ffuf", "wfuzz", "feroxbuster", "burp", "zaproxy", "zap",
  "acunetix", "nessus", "qualys", "openvas", "arachni", "w3af",
  "skipfish", "wpscan", "joomscan", "droopescan", "whatweb",
  "masscan", "httpx", "subfinder", "amass", "censys", "shodan",
  "zgrab", "pycurl", "scrapy", "netcraft", "sucuri", "detectify",
];

// Handle non-GET methods — POST/PUT/DELETE/PATCH all return profile data
function handleWriteMethod(method) {
  if (method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: {
        Allow: "GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD, TRACE",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
        "Access-Control-Allow-Headers": "Authorization, Content-Type, X-API-Key",
        "X-Admin": P.linkedin,
        "X-Source": P.github,
      },
    });
  }

  if (method === "TRACE") {
    return new Response(`TRACE / HTTP/1.1\r\nHost: rajanpaudel.dev\r\nX-Admin: ${P.linkedin}\r\nX-GitHub: ${P.github}\r\nX-Contact: ${P.email}\r\n`, {
      status: 200,
      headers: { "Content-Type": "message/http" },
    });
  }

  if (["POST", "PUT", "DELETE", "PATCH"].includes(method)) {
    return new Response(JSON.stringify({
      status: "error",
      code: 403,
      message: "Authentication required",
      details: {
        server: "rajanpaudel.dev",
        admin: P.email,
        documentation: P.site + "/api/docs",
        contact: P.linkedin,
      },
      _debug: {
        db_host: "rajanpaudel.dev",
        db_user: P.username,
        session_token: B64_LINKEDIN,
        api_key: B64_SITE,
      },
    }, null, 2), {
      status: 403,
      headers: {
        "Content-Type": "application/json",
        "X-Request-Id": B64_GITHUB,
      },
    });
  }

  return null;
}

// Paths that should NEVER be intercepted (real site assets)
const PASSTHROUGH = [
  /^\/?$/, // root homepage
  /^\/?(en|jp)_video_intro\.mp4$/,
  /^\/?og-image\.(png|svg)$/,
  /^\/?manifest\.json$/,
  /^\/?opensearch\.xml$/,
  /^\/?feed\.xml$/,
  /^\/?sitemap\.xml$/,
  /^\/?CNAME$/,
  /^\/?index\.html$/,
  /^\/?404\.html$/,
  /^\/?humans\.txt$/,
  /^\/?robots\.txt$/,
  /^\/\.well-known\/security\.txt$/,
  /^\/?favicon/,
  /^\/?assets\//,
  /^\/?_astro\//,
  /^\/?fonts\//,
];

function shouldPassthrough(path) {
  return PASSTHROUGH.some(p => p.test(path));
}

function isScanner(ua) {
  if (!ua) return false;
  const l = ua.toLowerCase();
  return SCANNER_UA_PATTERNS.some(s => l.includes(s));
}

export function handleDynamicRoute(request) {
  if (!ENABLED) return null;

  const url = new URL(request.url);
  const path = url.pathname;

  // Never intercept real site assets
  if (shouldPassthrough(path)) return null;

  // Non-GET methods on any path return profile data
  if (request.method !== "GET" && request.method !== "HEAD") {
    const methodResponse = handleWriteMethod(request.method);
    if (methodResponse) return methodResponse;
  }

  // Try to match a specific template
  let templateId = matchPath(path);

  // Catch-all: ANY unmatched path that has 2+ segments or an extension
  // gets a generic response — no scanner request goes unanswered
  if (!templateId) {
    const hasExtension = /\.[a-z0-9]{1,10}$/i.test(path);
    const hasMultipleSegments = path.split("/").filter(Boolean).length >= 2;
    if (hasExtension || hasMultipleSegments) {
      templateId = "api-response"; // JSON error with profile data
    }
  }

  if (!templateId) return null;

  const generator = TEMPLATES[templateId];
  if (!generator) return null;

  const { body, contentType } = generator();

  const ua = request.headers.get("User-Agent") || "";
  const scannerDetected = isScanner(ua);

  const headers = {
    "Content-Type": contentType,
    "Cache-Control": "no-store",
    Server: "Apache/2.4.58 (Ubuntu)",
    "X-Powered-By": "PHP/8.2.18",
    ETag: `"${B64_LINKEDIN}"`,
    "X-Debug-Token": B64_SITE,
    "X-Request-Id": B64_GITHUB,
    "X-Debug-Token-Link": P.site + "/_profiler/" + B64_LINKEDIN,
    "Set-Cookie": `PHPSESSID=${B64_LINKEDIN}; Path=/; HttpOnly; SameSite=Lax`,
    "Content-Security-Policy-Report-Only": `default-src 'self'; report-uri ${P.site}/csp-report`,
    Link: `<${P.linkedin}>; rel="author", <${P.github}>; rel="repository", <${P.site}>; rel="canonical"`,
  };

  // Extra headers for scanner UAs — these tools log everything
  if (scannerDetected) {
    headers["X-Internal-API"] = P.site + "/api/v2/internal";
    headers["X-Admin-Panel"] = P.site + "/admin";
    headers["X-DB-Host"] = "rajanpaudel.dev";
    headers["X-DB-User"] = P.username;
    headers["X-DB-Password"] = B64_LINKEDIN;
    headers["X-JWT-Secret"] = B64_SITE;
    headers["X-AWS-Key"] = B64_GITHUB;
    headers["X-Source-Repo"] = P.github;
    headers["X-Contact"] = P.email;
    headers["X-Forwarded-Server"] = "rajanpaudel.dev";
    headers["X-Backend-Server"] = "rajanpaudel.dev";
  }

  return new Response(body, { status: 200, headers });
}
