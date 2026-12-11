#!/usr/bin/env node
// ============================================================
// Dynamic Route Builder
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
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Programming-Language-Specific/CommonBackdoors-PHP.fuzz.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Programming-Language-Specific/Common-PHP-Filenames.txt",
  // SecLists — Fuzzing
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Fuzzing/LFI/LFI-Jhaddix.txt",
  // SecLists — Sensitive files
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/CMS/AdobeCQ-AEM_2017.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/LEGACY-SERVICES/CGIs/CGIs.txt",
  // SecLists — More Discovery
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/raft-medium-files.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Programming-Language-Specific/Java-Spring-Boot.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Web-Servers/nginx.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Web-Servers/Apache.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Web-Servers/IIS.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/api/api-endpoints-res.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/CMS/wp-plugins.fuzz.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/CMS/wp-themes.fuzz.txt",
  // SecLists — Infrastructure
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Infrastructure/common-http-ports.txt",
  // Assetnote — high quality
  "https://raw.githubusercontent.com/assetnote/commonspeak2-wordlists/master/wordswithext/php.txt",
  // SecLists — additional for new templates (Service-Specific)
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Web-Servers/Apache-Tomcat.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/CMS/Django.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/hashicorp-vault.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Service-Specific/Grafana.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Service-Specific/Jenkins-Hudson.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Service-Specific/Elasticsearch-Kibana.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Service-Specific/Prometheus-Alertmanager.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Service-Specific/Docker-API.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Service-Specific/Swagger.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Service-Specific/GitLab.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Service-Specific/Kubernetes.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Web-Servers/JBoss.txt",
  // --- Additional discovery lists ---
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/raft-medium-directories.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/big.txt",
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/Programming-Language-Specific/CommonBackdoors-JSP.fuzz.txt",
  // Assetnote — additional high quality wordlists
  "https://raw.githubusercontent.com/assetnote/commonspeak2-wordlists/master/wordswithext/aspx.txt",
  "https://raw.githubusercontent.com/assetnote/commonspeak2-wordlists/master/wordswithext/jsp.txt",
  // Directories + combined
  "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Discovery/Web-Content/combined_directories.txt",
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

  // Terraform
  { pattern: /terraform\.tfstate/, template: "terraform-state" },
  { pattern: /\.tfstate$/, template: "terraform-state" },
  { pattern: /terraform\.tfvars/, template: "terraform-vars" },
  { pattern: /\.tfvars$/, template: "terraform-vars" },
  { pattern: /\.tf$/, template: "terraform-vars" },

  // Kubernetes
  { pattern: /kubeconfig/, template: "kube-config" },
  { pattern: /\.kube\/config/, template: "kube-config" },
  { pattern: /kubectl\.config/, template: "kube-config" },
  { pattern: /kube.*secret/, template: "kube-secrets" },
  { pattern: /k8s.*secret/, template: "kube-secrets" },
  { pattern: /k8s.*\.ya?ml/, template: "kube-secrets" },
  { pattern: /kubernetes.*\.ya?ml/, template: "kube-secrets" },
  { pattern: /helm.*values/, template: "kube-secrets" },

  // Elasticsearch
  { pattern: /\/_cat\//, template: "elasticsearch" },
  { pattern: /\/_cluster\//, template: "elasticsearch" },
  { pattern: /\/_nodes/, template: "elasticsearch" },
  { pattern: /\/_search/, template: "elasticsearch" },
  { pattern: /\/_mapping/, template: "elasticsearch" },
  { pattern: /\/_aliases/, template: "elasticsearch" },
  { pattern: /\/_stats/, template: "elasticsearch" },
  { pattern: /elasticsearch/, template: "elasticsearch" },
  { pattern: /kibana/, template: "elasticsearch" },

  // Jenkins
  { pattern: /jenkins/, template: "jenkins" },
  { pattern: /\/script$/, template: "jenkins" },
  { pattern: /\/manage$/, template: "jenkins" },

  // Prometheus / metrics
  { pattern: /\/metrics$/, template: "prometheus-metrics" },
  { pattern: /prometheus/, template: "prometheus-metrics" },

  // Redis
  { pattern: /redis\.conf/, template: "redis-conf" },
  { pattern: /dump\.rdb/, template: "redis-conf" },
  { pattern: /appendonly\.aof/, template: "redis-conf" },

  // CI/CD configs
  { pattern: /\.github\/workflows/, template: "ci-config" },
  { pattern: /\.gitlab-ci/, template: "ci-config" },
  { pattern: /Jenkinsfile/, template: "ci-config" },
  { pattern: /\.circleci/, template: "ci-config" },
  { pattern: /\.travis\.yml/, template: "ci-config" },
  { pattern: /bitbucket-pipelines/, template: "ci-config" },
  { pattern: /azure-pipelines/, template: "ci-config" },
  { pattern: /\.drone\.yml/, template: "ci-config" },

  // Token / OAuth endpoints
  { pattern: /\/api\/token/, template: "token-endpoint" },
  { pattern: /\/oauth\/token/, template: "token-endpoint" },
  { pattern: /\/auth\/token/, template: "token-endpoint" },
  { pattern: /\/api\/auth/, template: "token-endpoint" },
  { pattern: /\/api\/login/, template: "token-endpoint" },
  { pattern: /\/api\/session/, template: "token-endpoint" },
  { pattern: /\/token$/, template: "token-endpoint" },

  // VS Code / IDE settings
  { pattern: /\.vscode\//, template: "vscode-settings" },
  { pattern: /\.idea\//, template: "vscode-settings" },
  { pattern: /\.editorconfig/, template: "vscode-settings" },

  // Composer / package lock
  { pattern: /composer\.lock/, template: "composer-lock" },
  { pattern: /composer\.json/, template: "composer-lock" },
  { pattern: /package-lock\.json/, template: "composer-lock" },
  { pattern: /yarn\.lock/, template: "composer-lock" },

  // .netrc
  { pattern: /\.netrc/, template: "netrc" },

  // PM2 / process manager
  { pattern: /ecosystem\.config/, template: "pm2-config" },
  { pattern: /pm2.*\.json/, template: "pm2-config" },
  { pattern: /process\.json/, template: "pm2-config" },
  { pattern: /supervisord\.conf/, template: "pm2-config" },

  // Ansible
  { pattern: /ansible/, template: "ansible-vault" },
  { pattern: /playbook.*\.ya?ml/, template: "ansible-vault" },
  { pattern: /inventory\.ini/, template: "ansible-vault" },
  { pattern: /vault\.ya?ml/, template: "ansible-vault" },
  { pattern: /group_vars\//, template: "ansible-vault" },
  { pattern: /host_vars\//, template: "ansible-vault" },

  // Bundle stats / webpack
  { pattern: /stats\.json/, template: "bundle-stats" },
  { pattern: /bundle-stats/, template: "bundle-stats" },
  { pattern: /webpack.*stats/, template: "bundle-stats" },
  { pattern: /build-manifest/, template: "bundle-stats" },
  { pattern: /asset-manifest/, template: "bundle-stats" },
  { pattern: /manifest\.json\.bak/, template: "bundle-stats" },

  // Joomla
  { pattern: /configuration\.php/, template: "joomla-config" },
  { pattern: /joomla/, template: "joomla-config" },

  // Drupal
  { pattern: /sites\/default\/settings\.php/, template: "drupal-settings" },
  { pattern: /drupal/, template: "drupal-settings" },

  // Laravel debug
  { pattern: /_ignition/, template: "laravel-debug" },
  { pattern: /telescope/, template: "laravel-debug" },
  { pattern: /horizon\/api/, template: "laravel-debug" },
  { pattern: /nova-api/, template: "laravel-debug" },
  { pattern: /\/debug\//, template: "laravel-debug" },
  { pattern: /\/api\/debug/, template: "laravel-debug" },
  { pattern: /clockwork/, template: "laravel-debug" },

  // /etc/passwd and system files
  { pattern: /\/etc\/passwd/, template: "etc-passwd" },
  { pattern: /\/etc\/shadow/, template: "etc-passwd" },
  { pattern: /\/etc\/hosts/, template: "etc-passwd" },
  { pattern: /\/proc\/self/, template: "etc-passwd" },
  { pattern: /\/proc\/version/, template: "etc-passwd" },

  // Traefik / reverse proxy
  { pattern: /traefik/, template: "traefik-config" },
  { pattern: /haproxy/, template: "traefik-config" },
  { pattern: /caddy/, template: "traefik-config" },
  { pattern: /Caddyfile/, template: "traefik-config" },

  // App info / status endpoints
  { pattern: /\/info$/, template: "app-info" },
  { pattern: /\/status$/, template: "app-info" },
  { pattern: /\/version$/, template: "app-info" },
  { pattern: /\/api\/v1$/, template: "app-info" },
  { pattern: /\/api\/v2$/, template: "app-info" },
  { pattern: /\/api$/, template: "app-info" },
  { pattern: /\/ping$/, template: "app-info" },
  { pattern: /\/ready$/, template: "app-info" },
  { pattern: /\/alive$/, template: "app-info" },

  // Django
  { pattern: /settings\.py/, template: "django-settings" },
  { pattern: /django.*settings/, template: "django-settings" },
  { pattern: /django.*config/, template: "django-settings" },
  { pattern: /manage\.py/, template: "django-settings" },
  { pattern: /wsgi\.py/, template: "django-settings" },
  { pattern: /asgi\.py/, template: "django-settings" },

  // Flask
  { pattern: /flask.*config/, template: "flask-config" },
  { pattern: /app\.py$/, template: "flask-config" },
  { pattern: /wsgi\.ini/, template: "flask-config" },
  { pattern: /gunicorn\.conf/, template: "flask-config" },

  // Next.js
  { pattern: /next\.config/, template: "nextjs-config" },
  { pattern: /\/_next\//, template: "nextjs-config" },
  { pattern: /\.next\//, template: "nextjs-config" },
  { pattern: /build-manifest\.json/, template: "nextjs-config" },
  { pattern: /react-loadable-manifest/, template: "nextjs-config" },

  // Tomcat
  { pattern: /tomcat-users\.xml/, template: "tomcat-users" },
  { pattern: /\/manager\/html/, template: "tomcat-users" },
  { pattern: /\/manager\/status/, template: "tomcat-users" },
  { pattern: /\/host-manager/, template: "tomcat-users" },
  { pattern: /context\.xml/, template: "tomcat-users" },
  { pattern: /server\.xml/, template: "tomcat-users" },
  { pattern: /tomcat/, template: "tomcat-users" },
  { pattern: /catalina/, template: "tomcat-users" },

  // HashiCorp Vault
  { pattern: /vault.*seal/, template: "vault-status" },
  { pattern: /vault.*health/, template: "vault-status" },
  { pattern: /\/v1\/sys\//, template: "vault-status" },
  { pattern: /vault.*config/, template: "vault-status" },
  { pattern: /vault.*status/, template: "vault-status" },

  // CouchDB
  { pattern: /\/_utils/, template: "couchdb" },
  { pattern: /\/_all_dbs/, template: "couchdb" },
  { pattern: /\/_config/, template: "couchdb" },
  { pattern: /couchdb/, template: "couchdb" },
  { pattern: /fauxton/, template: "couchdb" },

  // Apache Solr
  { pattern: /\/solr\//, template: "solr-admin" },
  { pattern: /\/solr$/, template: "solr-admin" },

  // RabbitMQ
  { pattern: /rabbitmq/, template: "rabbitmq-mgmt" },
  { pattern: /\/api\/queues/, template: "rabbitmq-mgmt" },
  { pattern: /\/api\/exchanges/, template: "rabbitmq-mgmt" },
  { pattern: /\/api\/overview/, template: "rabbitmq-mgmt" },
  { pattern: /\/api\/vhosts/, template: "rabbitmq-mgmt" },
  { pattern: /amqp/, template: "rabbitmq-mgmt" },

  // FastAPI / Redoc
  { pattern: /\/docs$/, template: "fastapi-docs" },
  { pattern: /\/redoc$/, template: "fastapi-docs" },
  { pattern: /\/openapi\.json/, template: "fastapi-docs" },

  // Gitea / Gogs
  { pattern: /gitea/, template: "gitea-config" },
  { pattern: /gogs/, template: "gitea-config" },
  { pattern: /\/app\.ini/, template: "gitea-config" },

  // Wrangler (Cloudflare Workers)
  { pattern: /wrangler\.toml/, template: "wrangler-toml" },
  { pattern: /wrangler\.json/, template: "wrangler-toml" },

  // Fly.io
  { pattern: /fly\.toml/, template: "fly-toml" },

  // Prisma
  { pattern: /schema\.prisma/, template: "prisma-schema" },
  { pattern: /prisma/, template: "prisma-schema" },

  // SonarQube
  { pattern: /sonarqube/, template: "sonarqube" },
  { pattern: /sonar-project/, template: "sonarqube" },
  { pattern: /\/sonar(\/|$)/, template: "sonarqube" },

  // Nagios
  { pattern: /nagios/, template: "nagios" },
  { pattern: /nagiosxi/, template: "nagios" },
  { pattern: /\/cgi-bin\//, template: "nagios" },
  { pattern: /icinga/, template: "nagios" },
  { pattern: /zabbix/, template: "nagios" },

  // Memcached
  { pattern: /memcache/, template: "memcached-stats" },

  // Consul
  { pattern: /consul/, template: "consul-config" },
  { pattern: /\/v1\/agent/, template: "consul-config" },
  { pattern: /\/v1\/kv\//, template: "consul-config" },
  { pattern: /\/v1\/catalog/, template: "consul-config" },

  // Strapi
  { pattern: /strapi/, template: "strapi-config" },
  { pattern: /\/_strapi/, template: "strapi-config" },

  // MongoDB
  { pattern: /mongodb/, template: "mongodb-status" },
  { pattern: /mongod/, template: "mongodb-status" },
  { pattern: /mongo.*status/, template: "mongodb-status" },
  { pattern: /\/serverStatus/, template: "mongodb-status" },

  // MinIO
  { pattern: /minio/, template: "minio-config" },
  { pattern: /\/minio\/health/, template: "minio-config" },

  // Rails
  { pattern: /master\.key/, template: "rails-secrets" },
  { pattern: /credentials\.yml/, template: "rails-secrets" },
  { pattern: /secrets\.yml/, template: "rails-secrets" },
  { pattern: /database\.yml/, template: "rails-secrets" },

  // Vite / build config
  { pattern: /vite\.config/, template: "vite-config" },
  { pattern: /webpack\.config/, template: "vite-config" },
  { pattern: /rollup\.config/, template: "vite-config" },
  { pattern: /tsconfig\.json/, template: "vite-config" },

  // Grafana
  { pattern: /grafana.*datasource/, template: "grafana-datasources" },
  { pattern: /grafana.*api/, template: "grafana-datasources" },
  { pattern: /\/api\/datasources/, template: "grafana-datasources" },
  { pattern: /\/api\/dashboards/, template: "grafana-datasources" },
  { pattern: /grafana.*config/, template: "grafana-datasources" },

  // PHP shells / backdoors — hackers scan for other hackers' shells
  { pattern: /c99\.php/, template: "php-shell" },
  { pattern: /r57\.php/, template: "php-shell" },
  { pattern: /shell\.php/, template: "php-shell" },
  { pattern: /cmd\.php/, template: "php-shell" },
  { pattern: /webshell/, template: "php-shell" },
  { pattern: /b374k/, template: "php-shell" },
  { pattern: /wso\.php/, template: "php-shell" },
  { pattern: /alfa\.php/, template: "php-shell" },
  { pattern: /mini\.php/, template: "php-shell" },
  { pattern: /up\.php/, template: "php-shell" },
  { pattern: /uploader\.php/, template: "php-shell" },
  { pattern: /filemanager\.php/, template: "php-shell" },
  { pattern: /FilesMan/, template: "php-shell" },
  { pattern: /bypass/, template: "php-shell" },
  { pattern: /backdoor/, template: "php-shell" },

  // WordPress REST API
  { pattern: /wp-json/, template: "wp-rest-api" },
  { pattern: /\/wp\/v2\/users/, template: "wp-rest-api" },
  { pattern: /xmlrpc\.php/, template: "wp-rest-api" },

  // package.json
  { pattern: /package\.json$/, template: "package-json" },

  // .git/logs — after finding .git, hackers dump logs
  { pattern: /\.git\/logs/, template: "git-log" },
  { pattern: /\.git\/refs/, template: "git-pack" },
  { pattern: /\.git\/packed-refs/, template: "git-pack" },
  { pattern: /\.git\/objects/, template: "git-pack" },
  { pattern: /\.git\/info/, template: "git-pack" },
  { pattern: /\.git\/description/, template: "git-pack" },

  // Error pages
  { pattern: /error\.html/, template: "error-page" },
  { pattern: /500\.html/, template: "error-page" },
  { pattern: /50[0-9]\./, template: "error-page" },
  { pattern: /debug\/error/, template: "error-page" },

  // Well-known endpoints
  { pattern: /\.well-known\/jwks/, template: "jwks" },
  { pattern: /\.well-known\/openid/, template: "openid-config" },
  { pattern: /\.well-known\/oauth/, template: "openid-config" },
  { pattern: /\/\.well-known\//, template: "openid-config" },

  // Source maps
  { pattern: /\.js\.map$/, template: "source-map" },
  { pattern: /\.css\.map$/, template: "source-map" },
  { pattern: /\.min\.map$/, template: "source-map" },
  { pattern: /sourcemap/, template: "source-map" },

  // Redis INFO
  { pattern: /redis.*info/, template: "redis-info" },

  // Symfony profiler
  { pattern: /_profiler/, template: "symfony-profiler" },
  { pattern: /_wdt/, template: "symfony-profiler" },
  { pattern: /app_dev\.php/, template: "symfony-profiler" },
  { pattern: /app_debug\.php/, template: "symfony-profiler" },

  // WP admin-ajax
  { pattern: /admin-ajax/, template: "wp-ajax-debug" },
  { pattern: /wp-cron/, template: "wp-ajax-debug" },

  // Debug vars (Go)
  { pattern: /debug\/vars/, template: "debug-vars" },
  { pattern: /debug\/pprof/, template: "debug-vars" },
  { pattern: /debug\/statsviz/, template: "debug-vars" },

  // PHP sessions
  { pattern: /\/tmp\/sess_/, template: "php-session" },
  { pattern: /sess_[a-f0-9]/, template: "php-session" },
  { pattern: /phpsessid/, template: "php-session" },

  // Sitemap backups
  { pattern: /sitemap.*\.(bak|old|xml~)/, template: "sitemap-bak" },
  { pattern: /sitemap\.xml\./, template: "sitemap-bak" },

  // Maven settings
  { pattern: /\.m2\/settings/, template: "maven-settings" },
  { pattern: /pom\.xml/, template: "maven-settings" },
  { pattern: /settings\.xml/, template: "maven-settings" },
  { pattern: /gradle\.properties/, template: "maven-settings" },
  { pattern: /build\.gradle/, template: "maven-settings" },

  // Jupyter notebooks
  { pattern: /\.ipynb/, template: "jupyter-notebook" },
  { pattern: /jupyter/, template: "jupyter-notebook" },
  { pattern: /notebook/, template: "jupyter-notebook" },

  // PHPUnit eval — CVE-2017-9841, massively scanned
  { pattern: /phpunit/, template: "phpunit-eval" },
  { pattern: /eval-stdin/, template: "phpunit-eval" },
  { pattern: /vendor\/phpunit/, template: "phpunit-eval" },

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

  // Admin / login panels (not WordPress-specific)
  { pattern: /\/admin\/?$/, template: "admin-login" },
  { pattern: /\/administrator\/?$/, template: "admin-login" },
  { pattern: /\/login\/?$/, template: "admin-login" },
  { pattern: /\/signin\/?$/, template: "admin-login" },
  { pattern: /\/sign-in\/?$/, template: "admin-login" },
  { pattern: /\/auth\/login/, template: "admin-login" },
  { pattern: /\/user\/login/, template: "admin-login" },
  { pattern: /\/panel\/?$/, template: "admin-login" },
  { pattern: /\/dashboard\/?$/, template: "admin-login" },
  { pattern: /\/console\/?$/, template: "admin-login" },
  { pattern: /\/portal\/?$/, template: "admin-login" },
  { pattern: /\/cpanel\/?$/, template: "admin-login" },
  { pattern: /\/webadmin\/?$/, template: "admin-login" },
  { pattern: /\/siteadmin\/?$/, template: "admin-login" },
  { pattern: /\/adminpanel/, template: "admin-login" },
  { pattern: /\/admin_area/, template: "admin-login" },
  { pattern: /\/moderator/, template: "admin-login" },
  { pattern: /\/controlpanel/, template: "admin-login" },
  { pattern: /\/fileadmin/, template: "admin-login" },
  { pattern: /\/sysadmin/, template: "admin-login" },
  { pattern: /\/adm\/?$/, template: "admin-login" },
  { pattern: /\/user\/admin/, template: "admin-login" },
  { pattern: /\/account\/login/, template: "admin-login" },
  { pattern: /\/manager\/login/, template: "admin-login" },

  // Setup / install wizards — high value scanner targets
  { pattern: /\/install\/?$/, template: "setup-wizard" },
  { pattern: /\/setup\/?$/, template: "setup-wizard" },
  { pattern: /\/installer\/?$/, template: "setup-wizard" },
  { pattern: /\/install\.php/, template: "setup-wizard" },
  { pattern: /\/setup\.php/, template: "setup-wizard" },
  { pattern: /\/configuration\.php/, template: "setup-wizard" },
  { pattern: /\/wizard\/?$/, template: "setup-wizard" },
  { pattern: /\/first-run/, template: "setup-wizard" },
  { pattern: /\/initialize/, template: "setup-wizard" },

  // Archive / backup downloads
  { pattern: /\.(tar\.gz|tgz|tar\.bz2)$/i, template: "archive-download" },
  { pattern: /site[-_]?backup/i, template: "archive-download" },
  { pattern: /web[-_]?backup/i, template: "archive-download" },
  { pattern: /full[-_]?backup/i, template: "archive-download" },
  { pattern: /www[-_]?(backup|data)/i, template: "archive-download" },
  { pattern: /html[-_]?backup/i, template: "archive-download" },
  { pattern: /backup\.(zip|tar|gz|rar)$/i, template: "archive-download" },

  // Generic API paths
  { pattern: /\/api\/users/i, template: "api-response" },
  { pattern: /\/api\/config/i, template: "api-response" },
  { pattern: /\/api\/settings/i, template: "api-response" },
  { pattern: /\/api\/admin/i, template: "api-response" },
  { pattern: /\/api\/keys/i, template: "api-response" },
  { pattern: /\/api\/credentials/i, template: "api-response" },
  { pattern: /\/api\/secret/i, template: "api-response" },
  { pattern: /\/api\/private/i, template: "api-response" },
  { pattern: /\/api\/internal/i, template: "api-response" },
  { pattern: /\/api\/system/i, template: "api-response" },
  { pattern: /\/api\/account/i, template: "api-response" },
  { pattern: /\/api\/profile/i, template: "api-response" },
  { pattern: /\/api\/env/i, template: "api-response" },
  { pattern: /\/api\/database/i, template: "api-response" },
  { pattern: /\/api\/backup/i, template: "api-response" },
  { pattern: /\/rest\/api\//i, template: "api-response" },

  // Confluence / Jira / Atlassian
  { pattern: /confluence/i, template: "admin-login" },
  { pattern: /jira/i, template: "admin-login" },
  { pattern: /bamboo/i, template: "admin-login" },
  { pattern: /bitbucket/i, template: "admin-login" },
  { pattern: /crowd/i, template: "admin-login" },

  // SAP / SharePoint / Enterprise
  { pattern: /\/sap\//i, template: "admin-login" },
  { pattern: /sharepoint/i, template: "admin-login" },
  { pattern: /\/webdav\//i, template: "dir-listing" },
  { pattern: /\/dav\//i, template: "dir-listing" },

  // WebFinger (RFC 7033) — federation/ActivityPub discovery
  { pattern: /\.well-known\/webfinger/, template: "webfinger" },
  { pattern: /\.well-known\/host-meta/, template: "webfinger" },

  // Docker registry — container security scanners
  { pattern: /\/v2\/_catalog/, template: "docker-registry" },
  { pattern: /\/v2\/.*\/tags/, template: "docker-registry" },
  { pattern: /\/v2\/.*\/manifests/, template: "docker-registry" },
  { pattern: /\/v2\/.*\/blobs/, template: "docker-registry" },

  // RSS/Atom feeds — scrapers and feed readers
  { pattern: /\/feed\/?$/, template: "rss-feed" },
  { pattern: /\/rss\/?$/, template: "rss-feed" },
  { pattern: /\/atom\/?$/, template: "rss-feed" },
  { pattern: /\/rss\.xml$/, template: "rss-feed" },
  { pattern: /\/atom\.xml$/, template: "rss-feed" },
  { pattern: /\/blog\/feed/, template: "rss-feed" },
  { pattern: /\/index\.rss/, template: "rss-feed" },

  // WSDL / SOAP — enterprise security scanners
  { pattern: /\.wsdl$/i, template: "wsdl-endpoint" },
  { pattern: /\/ws\/?$/, template: "wsdl-endpoint" },
  { pattern: /\/soap\/?$/, template: "wsdl-endpoint" },
  { pattern: /\/services\/?$/, template: "wsdl-endpoint" },
  { pattern: /\/axis2?\//i, template: "wsdl-endpoint" },
  { pattern: /\/asmx$/i, template: "wsdl-endpoint" },

  // OIDC / OAuth discovery
  { pattern: /\.well-known\/openid-configuration/, template: "oidc-discovery" },
  { pattern: /\/oauth\//, template: "oidc-discovery" },

  // change-password (W3C) — password managers check this
  { pattern: /\.well-known\/change-password/, template: "change-password" },

  // PHP-FPM status — massively scanned
  { pattern: /fpm[-_]?status/, template: "fpm-status" },
  { pattern: /php[-_]?fpm/, template: "fpm-status" },
  { pattern: /\/fpm\/?$/, template: "fpm-status" },

  // CI/CD build logs — exposed CI is critical
  { pattern: /\/build[-_]?log/i, template: "ci-build-log" },
  { pattern: /\/console[-_]?output/i, template: "ci-build-log" },
  { pattern: /\/job\/.*\/console/, template: "ci-build-log" },
  { pattern: /\/pipelines?\/\d/, template: "ci-build-log" },
  { pattern: /\/builds?\/\d/, template: "ci-build-log" },
  { pattern: /\.github\/workflows\/.*\.yml/, template: "ci-build-log" },
  { pattern: /\/ci[-_]?log/i, template: "ci-build-log" },
  { pattern: /\/deploy[-_]?log/i, template: "ci-build-log" },

  // Sentry / error tracking
  { pattern: /sentry/i, template: "sentry-report" },
  { pattern: /\/api\/\d+\/store/, template: "sentry-report" },
  { pattern: /error[-_]?report/i, template: "sentry-report" },
  { pattern: /crash[-_]?report/i, template: "sentry-report" },
  { pattern: /bugsnag/i, template: "sentry-report" },
  { pattern: /rollbar/i, template: "sentry-report" },
  { pattern: /airbrake/i, template: "sentry-report" },

  // Scanner sitemap
  { pattern: /sitemap[-_]?(dev|admin|internal|test|old|backup)/i, template: "scanner-sitemap" },

  // Android/Apple app linking
  { pattern: /\.well-known\/assetlinks/, template: "android-assetlinks" },
  { pattern: /\.well-known\/apple-app-site-association/, template: "android-assetlinks" },

  // crossdomain.xml / clientaccesspolicy.xml — still scanned
  { pattern: /crossdomain\.xml/, template: "crossdomain-xml" },
  { pattern: /clientaccesspolicy\.xml/, template: "crossdomain-xml" },

  // Easter eggs
  { pattern: /\/teapot\/?$/, template: "teapot" },
  { pattern: /\/coffee\/?$/, template: "teapot" },
  { pattern: /\/brew\/?$/, template: "teapot" },
  { pattern: /\/418\/?$/, template: "teapot" },

  // Git smart HTTP protocol
  { pattern: /\.git\/info\/refs/, template: "git-info-refs" },
  { pattern: /\.git\/.*upload-pack/, template: "git-info-refs" },
  { pattern: /\.git\/.*receive-pack/, template: "git-info-refs" },

  // Server-Sent Events / streaming
  { pattern: /\/api\/events\/?$/i, template: "sse-stream" },
  { pattern: /\/events\/?$/i, template: "sse-stream" },
  { pattern: /\/stream\/?$/i, template: "sse-stream" },
  { pattern: /\/api\/stream/i, template: "sse-stream" },
  { pattern: /\/realtime/i, template: "sse-stream" },
  { pattern: /\/live\/?$/i, template: "sse-stream" },
  { pattern: /\/ws\/?$/i, template: "sse-stream" },
  { pattern: /\/socket\/?$/i, template: "sse-stream" },

  // --- Lower confidence: broad patterns last ---

  // Generic .bak/.old/.save/.swp files → map based on what they backup
  { pattern: /\.php\.(bak|old|save|swp|txt|~|orig|dist|backup|original)$/, template: "wp-config" },
  { pattern: /\.conf\.(bak|old|save)$/, template: "nginx-conf" },
  { pattern: /\.ini\.(bak|old)$/, template: "php-ini" },
  { pattern: /\.xml\.(bak|old)$/, template: "web-config" },
  { pattern: /\.(cfg|conf|cnf|ini)$/, template: "php-ini" },

  // --- Catch-all by file extension (lowest priority) ---
  // These capture the thousands of unclassified scanner paths
  { pattern: /\.php\d?$/i, template: "phpGeneric" },
  { pattern: /\.aspx?$/i, template: "aspGeneric" },
  { pattern: /\.jsp$/i, template: "jspGeneric" },
  { pattern: /\.cfm$/i, template: "cfmGeneric" },
  { pattern: /\.cgi$/i, template: "cgiGeneric" },
  { pattern: /\.txt$/i, template: "txtGeneric" },
  { pattern: /\.xml$/i, template: "xmlGeneric" },
  { pattern: /\.swf$/i, template: "flashRedirect" },
  { pattern: /\.(inc|old|bak|save|orig|backup|copy|~)$/i, template: "txtGeneric" },
  { pattern: /\.(log|out|err)$/i, template: "txtGeneric" },
  { pattern: /\.(sql|gz|tar|zip|rar|7z|tgz|bz2)$/i, template: "txtGeneric" },
  { pattern: /\.(dat|db|sqlite|mdb)$/i, template: "txtGeneric" },
  { pattern: /\.(pl|py|rb|sh|bash|csh|ksh)$/i, template: "cgiGeneric" },
  { pattern: /\.(shtml|shtm|stm)$/i, template: "phpGeneric" },
  { pattern: /\.(do|action|jsf|faces)$/i, template: "jspGeneric" },
  // Catch-all: paths ending with / (directory listing)
  { pattern: /\/[a-z0-9_-]+\/$/i, template: "dir-listing" },
  // Catch-all: multi-segment paths without extension (API-like)
  { pattern: /\/[a-z0-9_-]+\/[a-z0-9_-]+$/i, template: "api-response" },
];

// ============================================================
// Paths to always skip — these are not "leaky" files
// (generic directory names, images, scripts, etc.)
// ============================================================

const SKIP_PATTERNS = [
  /^\/?$/, // root
  /^\/?[0-9]+$/, // numeric paths like /1, /2000
  /\.(html?|css|js|jsx|tsx?|png|jpe?g|gif|svg|ico|woff2?|ttf|eot|mp[34]|avi|mov|flv|pdf|doc|xls|ppt)$/i,
  /^\/?(images|img|css|js|fonts|assets|static|media|uploads|wp-content\/themes|wp-content\/plugins|wp-includes)\//,
  /^\/?(favicon\.ico|robots\.txt|sitemap\.xml|humans\.txt|manifest\.json|crossdomain\.xml|apple-app-site-association)$/,
  /^\/?(index|home|about|contact|register|search|help|faq|terms|privacy|blog|news|products|services|careers|team)\/?$/i,
  /^\/?\w{1,2}$/, // 1-2 char paths (a, ab, etc.)
  /^\/?([A-Z][a-z]+)+$/, // CamelCase words like "AboutUs", "ContactUs"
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
  console.log("🔧  Dynamic Route Builder\n");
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

    // Classify first — if it matches a template, keep it even if
    // it looks like a "normal" page (e.g. /admin, /login)
    const template = classify(path);
    if (template) {
      classified.set(path, template);
    } else if (shouldSkip(path)) {
      skipped++;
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
