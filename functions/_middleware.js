import { handleDynamicRoute } from "./_helpers/handler.js";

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
  const newResponse = new Response(response.body, response);
  for (const [k, v] of Object.entries(HEADERS)) {
    newResponse.headers.set(k, v);
  }

  // Inject structured data into HTML responses (non-homepage)
  // Link rel=author makes Google associate these pages with the profile
  if (
    newResponse.headers.get("Content-Type")?.includes("text/html") &&
    context.request.url &&
    !new URL(context.request.url).pathname.match(/^\/?$/)
  ) {
    newResponse.headers.set("Link",
      '<https://linkedin.com/in/rajan99702>; rel="author", <https://github.com/99702>; rel="repository"'
    );
  }

  return newResponse;
}
