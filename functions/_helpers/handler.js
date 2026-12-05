// ============================================================
// Dynamic Response Handler
//
// Called from the main middleware. Returns a Response if the
// path matches a dynamic route, or null to pass through normally.
// ============================================================

import { ENABLED } from "./config.js";
import { matchPath } from "./paths.js";
import { TEMPLATES } from "./templates.js";

export function handleDynamicRoute(request) {
  if (!ENABLED) return null;

  const url = new URL(request.url);
  const path = url.pathname;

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
      // Realistic server headers to sell the illusion
      Server: "Apache/2.4.58 (Ubuntu)",
      "X-Powered-By": "PHP/8.2.18",
    },
  });
}
