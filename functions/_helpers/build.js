#!/usr/bin/env node
// ============================================================
// Honeypot Path Builder
//
// Fetches paths from SecLists and other wordlists, classifies
// each path into a template category, and writes paths.js.
//
// Usage:
//   node functions/_helpers/build.js
//
// What it does:
//   1. Fetches wordlists from SecLists (GitHub raw)
//   2. Classifies each path using pattern rules
//   3. Deduplicates and sorts
//   4. Writes functions/_helpers/paths.js
//
// To add more wordlist sources:
//   Add URLs to the WORDLIST_URLS array below.
//
// To add more classification rules:
//   Add entries to CLASSIFY_RULES below.
// ============================================================

import { writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// ============================================================
// WORDLIST SOURCES — add more URLs here to expand coverage
// ============================================================

const WORDLIST_URLS = [
  // SecLists — Discovery/Web-Content
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/common.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/quickhits.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/web-extensions.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Common-DB-Backups.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/CommonBackdoors-PHP.fuzz.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Common-PHP-Filenames.txt",
  // SecLists — Fuzzing
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Fuzzing/LFI/LFI-etc-files-of-linux.txt",
  // SecLists — Sensitive files
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/AdobeCQ-AEM.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/CGIs.txt",
];

// ============================================================
// CLASSIFICATION RULES
// Order matters — first match wins.
// Each rule: { pattern: RegExp, template: string }
// ============================================================

const CLASSIFY_RULES = [
  // --- High confidence: file format is obvious ---

  // .env variants
  { pattern: /\/\.env($|[._~])/, template: "env" },
  { pattern: /\.env\./, template: "env" },

  // WordPress config
  { pattern: /wp-config\.php/, template: "wp-config" },
  { pattern: /wp-config/, template: "wp-config" },

  // WordPress login/admin
  { pattern: /wp-login/, template: "wp-login" },
  { pattern: /wp-admin/, template: "wp-login" },
  { pattern: /wp-signup/, template: "wp-login" },

  // Git
  { pattern: /\/\.git\/HEAD$/, template: "git-head" },
  { pattern: /\/\.git\/COMMIT/, template: "git-commit-msg" },
  { pattern: /\/\.git\//, template: "git-config" },
  { pattern: /\/\.git$/, template: "git-head" },
  { pattern: /\.gitconfig$/, template: "git-config" },

  // SVN
  { pattern: /\/\.svn\//, template: "svn-entries" },
  { pattern: /\/\.svn$/, template: "svn-entries" },

  // SSH keys
  { pattern: /id_rsa/, template: "ssh-key" },
  { pattern: /id_ed25519/, template: "ssh-key" },
  { pattern: /id_dsa/, template: "ssh-key" },
  { pattern: /id_ecdsa/, template: "ssh-key" },
  { pattern: /\.pem$/, template: "ssh-key" },
  { pattern: /private.?key/, template: "ssh-key" },
  { pattern: /authorized_keys/, template: "ssh-key" },
  { pattern: /known_hosts/, template: "ssh-key" },
  { pattern: /\/\.ssh/, template: "ssh-key" },

  // SQL dumps
  { pattern: /\.sql($|\.gz|\.bak|\.zip|\.old)/, template: "sql-dump" },
  { pattern: /dump\.sql/, template: "sql-dump" },
  { pattern: /backup\.sql/, template: "sql-dump" },
  { pattern: /database\.sql/, template: "sql-dump" },
  { pattern: /db[_-]?backup/, template: "sql-dump" },
  { pattern: /db[_-]?dump/, template: "sql-dump" },
  { pattern: /mysqldump/, template: "sql-dump" },

  // .htpasswd / .htaccess
  { pattern: /\.htpasswd/, template: "htpasswd" },
  { pattern: /\.htaccess/, template: "htaccess" },
  { pattern: /\.passwd$/, template: "htpasswd" },

  // Password files
  { pattern: /password[s]?\.txt/i, template: "htpasswd" },
  { pattern: /passwd\.txt/i, template: "htpasswd" },
  { pattern: /credentials\.txt/i, template: "htpasswd" },

  // phpinfo
  { pattern: /phpinfo\.php/, template: "phpinfo" },
  { pattern: /info\.php$/, template: "phpinfo" },
  { pattern: /test\.php$/, template: "phpinfo" },
  { pattern: /php_info/, template: "phpinfo" },

  // PHP ini
  { pattern: /php\.ini/, template: "php-ini" },

  // Server status
  { pattern: /server-status/, template: "server-status" },
  { pattern: /server-info/, template: "server-status" },

  // Debug/error logs
  { pattern: /debug\.log/, template: "debug-log" },
  { pattern: /error\.log/, template: "debug-log" },
  { pattern: /error_log$/, template: "debug-log" },
  { pattern: /access[_.]log/, template: "debug-log" },
  { pattern: /laravel\.log/, template: "debug-log" },
  { pattern: /application\.log/, template: "debug-log" },
  { pattern: /development\.log/, template: "debug-log" },
  { pattern: /production\.log/, template: "debug-log" },
  { pattern: /app\.log/, template: "debug-log" },
  { pattern: /\.log$/, template: "debug-log" },

  // Docker
  { pattern: /docker-compose/, template: "docker-compose" },
  { pattern: /Dockerfile/, template: "dockerfile" },
  { pattern: /\.dockerenv/, template: "dockerfile" },

  // DS_Store
  { pattern: /\.DS_Store/, template: "ds-store" },

  // Web.config (IIS)
  { pattern: /web\.config/i, template: "web-config" },
  { pattern: /applicationHost\.config/, template: "web-config" },
  { pattern: /machine\.config/, template: "web-config" },

  // Package manager auth
  { pattern: /\.npmrc$/, template: "npmrc" },
  { pattern: /\.yarnrc/, template: "npmrc" },
  { pattern: /\.pypirc/, template: "npmrc" },
  { pattern: /pip\.conf/, template: "npmrc" },
  { pattern: /\.gemrc/, template: "npmrc" },
  { pattern: /auth\.json/, template: "npmrc" },

  // YAML config
  { pattern: /config\.ya?ml$/, template: "config-yaml" },
  { pattern: /settings\.ya?ml$/, template: "config-yaml" },
  { pattern: /secrets\.ya?ml$/, template: "config-yaml" },
  { pattern: /application\.ya?ml$/, template: "config-yaml" },
  { pattern: /database\.ya?ml$/, template: "config-yaml" },
  { pattern: /credentials\.ya?ml$/, template: "config-yaml" },

  // JSON config / credentials
  { pattern: /credentials\.json/, template: "credentials-json" },
  { pattern: /secrets\.json/, template: "credentials-json" },
  { pattern: /client_secret/, template: "credentials-json" },
  { pattern: /service.account\.json/, template: "credentials-json" },
  { pattern: /firebase.*\.json/, template: "credentials-json" },
  { pattern: /appsettings.*\.json/, template: "credentials-json" },
  { pattern: /local\.settings\.json/, template: "credentials-json" },
  { pattern: /google.*credentials/, template: "credentials-json" },

  // Swagger / OpenAPI
  { pattern: /swagger\.json/, template: "swagger-json" },
  { pattern: /openapi\.json/, template: "swagger-json" },
  { pattern: /api-docs/, template: "swagger-json" },
  { pattern: /swagger-ui/, template: "swagger-json" },
  { pattern: /swagger\.yaml/, template: "swagger-json" },
  { pattern: /application\.wadl/, template: "swagger-json" },

  // Spring Boot actuator
  { pattern: /\/actuator/, template: "actuator" },
  { pattern: /\/health$/, template: "actuator" },
  { pattern: /\/healthz$/, template: "actuator" },
  { pattern: /health\/ready/, template: "actuator" },
  { pattern: /health\/live/, template: "actuator" },

  // GraphQL
  { pattern: /graphql/, template: "graphql" },
  { pattern: /graphiql/, template: "graphql" },

  // Nginx / Apache config
  { pattern: /nginx\.conf/, template: "nginx-conf" },
  { pattern: /httpd\.conf/, template: "nginx-conf" },
  { pattern: /apache2?\.conf/, template: "nginx-conf" },
  { pattern: /sites-enabled/, template: "nginx-conf" },
  { pattern: /sites-available/, template: "nginx-conf" },

  // Admin panels / DB admin
  { pattern: /phpmyadmin/i, template: "adminer" },
  { pattern: /phpMyAdmin/i, template: "adminer" },
  { pattern: /adminer/i, template: "adminer" },
  { pattern: /\/pma(\/|$)/i, template: "adminer" },
  { pattern: /myadmin/i, template: "adminer" },
  { pattern: /dbadmin/i, template: "adminer" },
  { pattern: /sqladmin/i, template: "adminer" },
  { pattern: /phpPgAdmin/i, template: "adminer" },
  { pattern: /pgadmin/i, template: "adminer" },
  { pattern: /phpliteadmin/i, template: "adminer" },

  // Bash / shell history
  { pattern: /\.bash_history/, template: "bash-history" },
  { pattern: /\.sh_history/, template: "bash-history" },
  { pattern: /\.mysql_history/, template: "bash-history" },
  { pattern: /\.psql_history/, template: "bash-history" },
  { pattern: /\.history$/, template: "bash-history" },
  { pattern: /\.zsh_history/, template: "bash-history" },
  { pattern: /\.node_repl_history/, template: "bash-history" },
  { pattern: /\.python_history/, template: "bash-history" },
  { pattern: /\.rediscli_history/, template: "bash-history" },

  // AWS
  { pattern: /\.aws\/credentials/, template: "aws-credentials" },
  { pattern: /\.aws\/config/, template: "aws-credentials" },

  // robots.txt backups
  { pattern: /robots\.txt\.(bak|old|save|~)/, template: "robots-bak" },

  // Procfile
  { pattern: /Procfile/, template: "procfile" },

  // Backup directories (directory listing)
  { pattern: /\/backup(s)?\/?$/, template: "backup-listing" },
  { pattern: /\/bak\/?$/, template: "backup-listing" },
  { pattern: /\/db\/?$/, template: "backup-listing" },
  { pattern: /\/dump(s)?\/?$/, template: "backup-listing" },
  { pattern: /\/export\/?$/, template: "backup-listing" },
  { pattern: /\/old\/?$/, template: "backup-listing" },
  { pattern: /\/temp\/?$/, template: "backup-listing" },
  { pattern: /\/tmp\/?$/, template: "backup-listing" },

  // security.txt
  { pattern: /security\.txt/, template: "security-txt" },

  // --- Lower confidence: broad patterns last ---

  // Generic .bak/.old/.save/.swp files → map based on what they backup
  { pattern: /\.php\.(bak|old|save|swp|txt|~|orig|dist|backup|original)$/, template: "wp-config" },
  { pattern: /\.conf\.(bak|old|save)$/, template: "nginx-conf" },
  { pattern: /\.ini\.(bak|old)$/, template: "php-ini" },
  { pattern: /\.xml\.(bak|old)$/, template: "web-config" },
  { pattern: /\.(cfg|conf|cnf|ini)$/, template: "php-ini" },
];

// ============================================================
// Paths to always skip — these are not "leaky" files
// (generic directory names, images, scripts, etc.)
// ============================================================

const SKIP_PATTERNS = [
  /^\/?$/, // root
  /^\/?[0-9]+$/, // numeric paths like /1, /2000
  /\.(html?|css|js|jsx|tsx?|png|jpe?g|gif|svg|ico|woff2?|ttf|eot|mp[34]|avi|mov|flv|swf|pdf|doc|xls|ppt)$/i,
  /^\/?(images|img|css|js|fonts|assets|static|media|uploads|wp-content\/themes|wp-content\/plugins|wp-includes)\//,
  /^\/?(favicon\.ico|robots\.txt|sitemap\.xml|humans\.txt|manifest\.json|crossdomain\.xml|apple-app-site-association)$/,
  /^\/?(index|home|about|contact|login|register|search|help|faq|terms|privacy|blog|news|products|services|careers|team)\/?$/i,
  /^\/?\w{1,2}$/, // 1-2 char paths (a, ab, etc.)
  /^\/?([A-Z][a-z]+)+$/, // CamelCase words like "AboutUs", "ContactUs"
  /^\/?[\w-]+\/?$/, // single word paths — these are normal pages, not leaks
];

function shouldSkip(path) {
  return SKIP_PATTERNS.some((p) => p.test(path));
}

// ============================================================
// FETCH & CLASSIFY
// ============================================================

async function fetchWordlist(url) {
  console.log(`  Fetching: ${url.split("/").pop()}`);
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.warn(`  ⚠ Failed (${res.status}): ${url}`);
      return [];
    }
    const text = await res.text();
    return text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"));
  } catch (err) {
    console.warn(`  ⚠ Error fetching ${url}: ${err.message}`);
    return [];
  }
}

function classify(path) {
  for (const rule of CLASSIFY_RULES) {
    if (rule.pattern.test(path)) {
      return rule.template;
    }
  }
  return null;
}

function normalizePath(raw) {
  let p = raw.trim();
  // Remove leading dots or double-slashes, ensure starts with /
  if (!p.startsWith("/")) p = "/" + p;
  // Remove trailing slash (except for directory listings)
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  // Skip paths with query strings, fragments, or wildcards
  if (/[?#*{}]/.test(p)) return null;
  // Skip very long paths (likely junk)
  if (p.length > 200) return null;
  return p;
}

// ============================================================
// CODE GENERATION
// ============================================================

function generatePathsModule(classified) {
  // Group paths by template
  const groups = {};
  for (const [path, template] of classified) {
    if (!groups[template]) groups[template] = [];
    groups[template].push(path);
  }

  // Sort groups by template name, paths alphabetically
  const sortedTemplates = Object.keys(groups).sort();
  for (const t of sortedTemplates) {
    groups[t].sort();
  }

  // Build the JS source
  let src = `// ============================================================
// AUTO-GENERATED by build.js — do not edit manually
// Run: node functions/_helpers/build.js
//
// Generated: ${new Date().toISOString()}
// Total paths: ${classified.length}
// Templates: ${sortedTemplates.length}
// ============================================================

// Exact path → template ID (hash map for O(1) lookup)
const EXACT_MAP = new Map();\n\n`;

  // Emit each group as an array + register call
  for (const template of sortedTemplates) {
    const paths = groups[template];
    const varName = template.replace(/[^a-zA-Z0-9]/g, "_").toUpperCase() + "_PATHS";
    src += `// --- ${template} (${paths.length} paths) ---\n`;
    src += `const ${varName} = [\n`;
    for (const p of paths) {
      src += `  ${JSON.stringify(p)},\n`;
    }
    src += `];\n`;
    src += `${varName}.forEach(p => EXACT_MAP.set(p, ${JSON.stringify(template)}));\n\n`;
  }

  // Pattern rules (fallback for paths not in exact map)
  src += `// Pattern rules — checked only if exact match fails
const PATTERN_RULES = [\n`;

  for (const rule of CLASSIFY_RULES) {
    src += `  { pattern: ${rule.pattern.toString()}, template: ${JSON.stringify(rule.template)} },\n`;
  }

  src += `];\n\n`;

  // Lookup function
  src += `// ============================================================
// Lookup function — returns template ID or null
// ============================================================

export function matchPath(path) {
  const normalized = path.length > 1 ? path.replace(/\\/+$/, "") : path;

  // 1. Exact match (O(1))
  const exact = EXACT_MAP.get(normalized);
  if (exact) return exact;

  // 2. Pattern match
  for (const rule of PATTERN_RULES) {
    if (rule.pattern.test(normalized)) return rule.template;
  }

  return null;
}

export function getRegisteredPathCount() {
  return EXACT_MAP.size;
}
`;

  return src;
}

// ============================================================
// MAIN
// ============================================================

async function main() {
  console.log("🕸  Honeypot Path Builder\n");
  console.log("Fetching wordlists...");

  // Fetch all wordlists in parallel
  const results = await Promise.all(WORDLIST_URLS.map(fetchWordlist));
  const allRaw = results.flat();
  console.log(`\nFetched ${allRaw.length} raw entries from ${WORDLIST_URLS.length} sources\n`);

  // Normalize, classify, deduplicate
  const classified = new Map(); // path → template
  let skipped = 0;
  let unclassified = 0;

  for (const raw of allRaw) {
    const path = normalizePath(raw);
    if (!path) continue;
    if (classified.has(path)) continue; // dedupe
    if (shouldSkip(path)) {
      skipped++;
      continue;
    }

    const template = classify(path);
    if (template) {
      classified.set(path, template);
    } else {
      unclassified++;
    }
  }

  console.log(`Classified: ${classified.size} paths`);
  console.log(`Skipped (not leak-like): ${skipped}`);
  console.log(`Unclassified (no template match): ${unclassified}\n`);

  // Print breakdown by template
  const counts = {};
  for (const [, t] of classified) {
    counts[t] = (counts[t] || 0) + 1;
  }
  console.log("Template breakdown:");
  for (const [t, c] of Object.entries(counts).sort((a, b) => b[1] - a[1])) {
    console.log(`  ${t.padEnd(20)} ${c}`);
  }

  // Generate and write paths.js
  const source = generatePathsModule([...classified.entries()]);
  const outPath = join(__dirname, "paths.js");
  writeFileSync(outPath, source, "utf-8");
  console.log(`\n✅ Written to ${outPath}`);
  console.log(`   ${classified.size} paths across ${Object.keys(counts).length} templates`);
}

main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
