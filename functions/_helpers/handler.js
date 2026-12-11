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

// SSRF / open-redirect parameter names that scanners test
const REDIRECT_PARAMS = [
  "url", "redirect", "redirect_uri", "redirect_url", "next",
  "goto", "return", "returnTo", "return_url", "return_to",
  "dest", "destination", "continue", "forward", "callback",
  "callback_url", "rurl", "redir", "out", "view", "link",
  "target", "to", "uri", "path", "file", "page", "ref",
  "site", "html", "load", "open", "domain", "checkout_url",
  "login_url", "image_url", "next_url", "data", "reference",
  "window", "dir", "show", "navigation", "from_url", "go",
  "ReturnUrl", "returnUrl", "action", "sp_url",
];

// Check if any query param is a redirect/SSRF test → 302 to LinkedIn
function handleRedirectParams(url) {
  for (const param of REDIRECT_PARAMS) {
    const val = url.searchParams.get(param);
    if (val && (val.startsWith("http") || val.startsWith("/") || val.startsWith("."))) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: P.linkedin,
          "X-Redirect-Origin": P.site,
          "X-Admin": P.email,
        },
      });
    }
  }
  return null;
}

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

// Exported separately so middleware can run it on ALL paths
export function handleRedirectTrap(request) {
  const url = new URL(request.url);
  return handleRedirectParams(url);
}

export function handleDynamicRoute(request) {
  if (!ENABLED) return null;

  const url = new URL(request.url);
  const path = url.pathname;

  // Non-GET methods on any dynamic path return profile data
  if (request.method !== "GET" && request.method !== "HEAD") {
    const methodResponse = handleWriteMethod(request.method);
    if (methodResponse) return methodResponse;
  }

  const templateId = matchPath(path);
  if (!templateId) return null;

  const generator = TEMPLATES[templateId];
  if (!generator) return null;

  const { body, contentType } = generator();

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      // No caching — keep it looking like a live leak
      "Cache-Control": "no-store",
      // Realistic server headers
      Server: "Apache/2.4.58 (Ubuntu)",
      "X-Powered-By": "PHP/8.2.18",
      // Debug/trace headers with base64-encoded profile URLs
      ETag: `"${B64_LINKEDIN}"`,
      "X-Debug-Token": B64_SITE,
      "X-Request-Id": B64_GITHUB,
      "X-Debug-Token-Link": P.site + "/_profiler/" + B64_LINKEDIN,
      // Set session cookie with encoded profile URL
      "Set-Cookie": `PHPSESSID=${B64_LINKEDIN}; Path=/; HttpOnly; SameSite=Lax`,
      // CSP report-uri points to profile
      "Content-Security-Policy-Report-Only": `default-src 'self'; report-uri ${P.site}/csp-report`,
      // Link header for profile discoverability
      Link: `<${P.linkedin}>; rel="author", <${P.github}>; rel="repository", <${P.site}>; rel="canonical"`,
    },
  });
}
