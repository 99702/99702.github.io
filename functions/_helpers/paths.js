// ============================================================
// Path Classifier — pattern-based matching only
//
// Previously this file was 73MB with 1.2M pre-classified paths
// in a Map. The pattern rules already classify every path, so
// the Map was redundant and caused massive cold-start times.
//
// Now: pure regex matching. ~5KB instead of 73MB. Instant load.
// ============================================================

const CLASSIFY_RULES = [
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
  { pattern: /\/\.git\/logs/, template: "git-log" },
  { pattern: /\/\.git\/refs/, template: "git-pack" },
  { pattern: /\/\.git\/packed-refs/, template: "git-pack" },
  { pattern: /\/\.git\/objects\/[0-9a-f]{2}\/[0-9a-f]+/i, template: "git-objects" },
  { pattern: /\/\.git\/objects\/pack/i, template: "git-objects" },
  { pattern: /\/\.git\/objects\/info/i, template: "git-objects" },
  { pattern: /\/\.git\/objects/, template: "git-pack" },
  { pattern: /\/\.git\/info\/refs/, template: "git-info-refs" },
  { pattern: /\/\.git\/.*upload-pack/, template: "git-info-refs" },
  { pattern: /\/\.git\/.*receive-pack/, template: "git-info-refs" },
  { pattern: /\/\.git\/info/, template: "git-pack" },
  { pattern: /\/\.git\/description/, template: "git-pack" },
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
  { pattern: /redis.*info/, template: "redis-info" },

  // CI/CD configs
  { pattern: /\.github\/workflows\/.*\.yml/, template: "ci-build-log" },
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

  // PHP shells / backdoors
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

  // Error pages
  { pattern: /error\.html/, template: "error-page" },
  { pattern: /500\.html/, template: "error-page" },
  { pattern: /50[0-9]\./, template: "error-page" },
  { pattern: /debug\/error/, template: "error-page" },

  // Well-known endpoints
  { pattern: /\.well-known\/jwks/, template: "jwks" },
  { pattern: /\.well-known\/openid-configuration/, template: "oidc-discovery" },
  { pattern: /\.well-known\/oauth/, template: "openid-config" },
  { pattern: /\.well-known\/webfinger/, template: "webfinger" },
  { pattern: /\.well-known\/host-meta/, template: "webfinger" },
  { pattern: /\.well-known\/change-password/, template: "change-password" },
  { pattern: /\.well-known\/assetlinks/, template: "android-assetlinks" },
  { pattern: /\.well-known\/apple-app-site-association/, template: "android-assetlinks" },
  { pattern: /\/\.well-known\//, template: "openid-config" },

  // Source maps
  { pattern: /\.js\.map$/, template: "source-map" },
  { pattern: /\.css\.map$/, template: "source-map" },
  { pattern: /\.min\.map$/, template: "source-map" },
  { pattern: /sourcemap/, template: "source-map" },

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
  { pattern: /sitemap[-_]?(dev|admin|internal|test|old|backup)/i, template: "scanner-sitemap" },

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

  // PHPUnit eval — CVE-2017-9841
  { pattern: /phpunit/, template: "phpunit-eval" },
  { pattern: /eval-stdin/, template: "phpunit-eval" },
  { pattern: /vendor\/phpunit/, template: "phpunit-eval" },

  // robots.txt backups
  { pattern: /robots\.txt\.(bak|old|save|~)/, template: "robots-bak" },

  // Procfile
  { pattern: /Procfile/, template: "procfile" },

  // Backup directories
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

  // Admin / login panels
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

  // Setup / install wizards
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

  // Enterprise tools
  { pattern: /confluence/i, template: "admin-login" },
  { pattern: /jira/i, template: "admin-login" },
  { pattern: /bamboo/i, template: "admin-login" },
  { pattern: /bitbucket/i, template: "admin-login" },
  { pattern: /crowd/i, template: "admin-login" },
  { pattern: /\/sap\//i, template: "admin-login" },
  { pattern: /sharepoint/i, template: "admin-login" },
  { pattern: /\/webdav\//i, template: "dir-listing" },
  { pattern: /\/dav\//i, template: "dir-listing" },

  // Docker registry
  { pattern: /\/v2\/_catalog/, template: "docker-registry" },
  { pattern: /\/v2\/.*\/tags/, template: "docker-registry" },
  { pattern: /\/v2\/.*\/manifests/, template: "docker-registry" },
  { pattern: /\/v2\/.*\/blobs/, template: "docker-registry" },

  // RSS/Atom feeds
  { pattern: /\/feed\/?$/, template: "rss-feed" },
  { pattern: /\/rss\/?$/, template: "rss-feed" },
  { pattern: /\/atom\/?$/, template: "rss-feed" },
  { pattern: /\/rss\.xml$/, template: "rss-feed" },
  { pattern: /\/atom\.xml$/, template: "rss-feed" },
  { pattern: /\/blog\/feed/, template: "rss-feed" },
  { pattern: /\/index\.rss/, template: "rss-feed" },

  // WSDL / SOAP
  { pattern: /\.wsdl$/i, template: "wsdl-endpoint" },
  { pattern: /\/ws\/?$/, template: "wsdl-endpoint" },
  { pattern: /\/soap\/?$/, template: "wsdl-endpoint" },
  { pattern: /\/services\/?$/, template: "wsdl-endpoint" },
  { pattern: /\/axis2?\//i, template: "wsdl-endpoint" },
  { pattern: /\/asmx$/i, template: "wsdl-endpoint" },

  // OIDC / OAuth discovery
  { pattern: /\/oauth\//, template: "oidc-discovery" },

  // PHP-FPM status
  { pattern: /fpm[-_]?status/, template: "fpm-status" },
  { pattern: /php[-_]?fpm/, template: "fpm-status" },
  { pattern: /\/fpm\/?$/, template: "fpm-status" },

  // CI/CD build logs
  { pattern: /\/build[-_]?log/i, template: "ci-build-log" },
  { pattern: /\/console[-_]?output/i, template: "ci-build-log" },
  { pattern: /\/job\/.*\/console/, template: "ci-build-log" },
  { pattern: /\/pipelines?\/\d/, template: "ci-build-log" },
  { pattern: /\/builds?\/\d/, template: "ci-build-log" },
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

  // Android/Apple app linking
  { pattern: /crossdomain\.xml/, template: "crossdomain-xml" },
  { pattern: /clientaccesspolicy\.xml/, template: "crossdomain-xml" },

  // Protected paths (HTTP Basic Auth challenge in handler.js)
  { pattern: /\/protected\/?$/i, template: "api-response" },
  { pattern: /\/private\/?$/i, template: "api-response" },
  { pattern: /\/internal\/?$/i, template: "api-response" },
  { pattern: /\/secret\/?$/i, template: "api-response" },
  { pattern: /\/restricted\/?$/i, template: "api-response" },
  { pattern: /\/confidential\/?$/i, template: "api-response" },

  // Easter eggs
  { pattern: /\/teapot\/?$/, template: "teapot" },
  { pattern: /\/coffee\/?$/, template: "teapot" },
  { pattern: /\/brew\/?$/, template: "teapot" },
  { pattern: /\/418\/?$/, template: "teapot" },

  // Server-Sent Events / streaming
  { pattern: /\/api\/events\/?$/i, template: "sse-stream" },
  { pattern: /\/events\/?$/i, template: "sse-stream" },
  { pattern: /\/stream\/?$/i, template: "sse-stream" },
  { pattern: /\/api\/stream/i, template: "sse-stream" },
  { pattern: /\/realtime/i, template: "sse-stream" },
  { pattern: /\/live\/?$/i, template: "sse-stream" },
  { pattern: /\/socket\/?$/i, template: "sse-stream" },

  // Hall of fame / security acknowledgments
  { pattern: /\/security\/hall-of-fame/i, template: "hall-of-fame" },
  { pattern: /\/security\/thanks/i, template: "hall-of-fame" },
  { pattern: /\/security\/acknowledgments/i, template: "hall-of-fame" },
  { pattern: /\/responsible-disclosure/i, template: "hall-of-fame" },
  { pattern: /\/bug-bounty/i, template: "hall-of-fame" },

  // Hire API
  { pattern: /\/api\/v2\/hire/i, template: "hire-api" },
  { pattern: /\/api\/hire/i, template: "hire-api" },
  { pattern: /\/hire\/?$/i, template: "hire-api" },
  { pattern: /\/resume\.json/i, template: "hire-api" },

  // oEmbed
  { pattern: /\/oembed/i, template: "oembed" },
  { pattern: /\/api\/oembed/i, template: "oembed" },

  // vCard / contact card
  { pattern: /\/contact\.vcf/i, template: "vcard" },
  { pattern: /\/card\.vcf/i, template: "vcard" },
  { pattern: /\/.well-known\/carddav/i, template: "vcard" },

  // Exchange / OWA — massively scanned
  { pattern: /\/owa\/?$/i, template: "exchange-login" },
  { pattern: /\/owa\/auth/i, template: "exchange-login" },
  { pattern: /\/ecp\/?$/i, template: "exchange-login" },
  { pattern: /\/ews\//i, template: "exchange-login" },
  { pattern: /\/exchange\/?$/i, template: "exchange-login" },
  { pattern: /\/outlook\/?$/i, template: "exchange-login" },
  { pattern: /\/mail\/?$/i, template: "exchange-login" },
  { pattern: /\/webmail\/?$/i, template: "exchange-login" },
  { pattern: /\/roundcube/i, template: "exchange-login" },
  { pattern: /\/zimbra/i, template: "exchange-login" },
  { pattern: /\/horde/i, template: "exchange-login" },

  // VPN / Fortinet / Pulse / Citrix
  { pattern: /\/remote\/login/i, template: "vpn-login" },
  { pattern: /\/remote\/fgt_lang/i, template: "vpn-login" },
  { pattern: /\/sslvpn/i, template: "vpn-login" },
  { pattern: /\/vpn\/?$/i, template: "vpn-login" },
  { pattern: /\/+CSCOE+/i, template: "vpn-login" },
  { pattern: /\/dana-na/i, template: "vpn-login" },
  { pattern: /\/global-protect/i, template: "vpn-login" },
  { pattern: /\/citrix\//i, template: "vpn-login" },
  { pattern: /\/netscaler/i, template: "vpn-login" },

  // npm / PyPI / package registry
  { pattern: /\/simple\/?$/i, template: "npm-registry" },
  { pattern: /\/-\/all\/?$/i, template: "npm-registry" },
  { pattern: /\/-\/npm\/v1\//i, template: "npm-registry" },
  { pattern: /\/pypi\//i, template: "npm-registry" },
  { pattern: /\/registry\/?$/i, template: "npm-registry" },

  // Autodiscover (Exchange)
  { pattern: /\/autodiscover/i, template: "autodiscover" },
  { pattern: /\/Autodiscover/i, template: "autodiscover" },
  { pattern: /\/mapi\//i, template: "autodiscover" },

  // NTLM / Windows auth
  { pattern: /\/ntlm/i, template: "ntlm-auth" },
  { pattern: /\/negotiate/i, template: "ntlm-auth" },
  { pattern: /\/adfs\//i, template: "ntlm-auth" },
  { pattern: /\/certsrv/i, template: "ntlm-auth" },

  // Fediverse / nodeinfo
  { pattern: /\.well-known\/nodeinfo/i, template: "nodeinfo" },

  // Source viewer
  { pattern: /\/source\/?$/i, template: "source-viewer" },
  { pattern: /\/how-it-works/i, template: "source-viewer" },
  { pattern: /\/about-this-site/i, template: "source-viewer" },

  // ads.txt / app-ads.txt
  { pattern: /\/ads\.txt$/i, template: "ads-txt" },
  { pattern: /\/app-ads\.txt$/i, template: "ads-txt" },
  { pattern: /\/sellers\.json$/i, template: "ads-txt" },

  // SCADA / IoT / Industrial
  { pattern: /\/modbus/i, template: "scada" },
  { pattern: /\/bacnet/i, template: "scada" },
  { pattern: /\/scada/i, template: "scada" },
  { pattern: /\/plc/i, template: "scada" },
  { pattern: /\/iot\//i, template: "scada" },
  { pattern: /\/device\/api/i, template: "scada" },
  { pattern: /\/mqtt/i, template: "scada" },

  // Crypto / wallet / mining
  { pattern: /\/wallet/i, template: "crypto-config" },
  { pattern: /\/mining/i, template: "crypto-config" },
  { pattern: /\/stratum/i, template: "crypto-config" },
  { pattern: /\/crypto/i, template: "crypto-config" },
  { pattern: /\/eth\/?$/i, template: "crypto-config" },
  { pattern: /\/blockchain/i, template: "crypto-config" },
  { pattern: /\/web3/i, template: "crypto-config" },

  // llms.txt
  { pattern: /\/llms\.txt$/i, template: "llms-txt" },
  { pattern: /\/llms-full\.txt$/i, template: "llms-txt" },

  // S3 bucket listing
  { pattern: /\/s3\//i, template: "s3-listing" },
  { pattern: /\/bucket/i, template: "s3-listing" },
  { pattern: /ListBucket/i, template: "s3-listing" },
  { pattern: /\/aws\/s3/i, template: "s3-listing" },

  // Debug env dump
  { pattern: /\/debug\/env/i, template: "debug-env" },
  { pattern: /\/env\.json/i, template: "debug-env" },
  { pattern: /\/config\/env/i, template: "debug-env" },
  { pattern: /\/process\/env/i, template: "debug-env" },
  { pattern: /\/internal\/env/i, template: "debug-env" },

  // Reverse proxy misconfiguration
  { pattern: /\/proxy\/?$/i, template: "reverse-proxy-leak" },
  { pattern: /\/gateway\/?$/i, template: "reverse-proxy-leak" },
  { pattern: /\/upstream/i, template: "reverse-proxy-leak" },
  { pattern: /\/balancer-manager/i, template: "reverse-proxy-leak" },
  { pattern: /\/proxy-status/i, template: "reverse-proxy-leak" },

  // Kubernetes API
  { pattern: /\/api\/v1\/namespaces/i, template: "k8s-api" },
  { pattern: /\/api\/v1\/pods/i, template: "k8s-api" },
  { pattern: /\/api\/v1\/secrets/i, template: "k8s-api" },
  { pattern: /\/api\/v1\/services/i, template: "k8s-api" },
  { pattern: /\/apis\/apps/i, template: "k8s-api" },
  { pattern: /\/apis\/?$/i, template: "k8s-api" },
  { pattern: /\/dashboard\/api/i, template: "k8s-api" },

  // Email autoconfig (Thunderbird/Outlook)
  { pattern: /\/mail\/config-v1/i, template: "email-autoconfig" },
  { pattern: /\/autoconfig/i, template: "email-autoconfig" },
  { pattern: /\/email-settings/i, template: "email-autoconfig" },

  // PGP / GPG keys
  { pattern: /\.well-known\/openpgpkey/i, template: "pgp-key" },
  { pattern: /\/pgp\/?$/i, template: "pgp-key" },
  { pattern: /\/gpg\/?$/i, template: "pgp-key" },
  { pattern: /\/pubkey/i, template: "pgp-key" },
  { pattern: /\/public[_-]?key\.asc/i, template: "pgp-key" },

  // Matrix federation
  { pattern: /\.well-known\/matrix/i, template: "matrix-server" },
  { pattern: /\/_matrix\//i, template: "matrix-server" },
  { pattern: /\/_synapse\//i, template: "matrix-server" },

  // Docker auth config
  { pattern: /\.docker\/config/i, template: "docker-auth" },
  { pattern: /docker.*auth/i, template: "docker-auth" },
  { pattern: /registry.*auth/i, template: "docker-auth" },

  // GitHub/GitLab webhooks
  { pattern: /\/hooks\/?$/i, template: "webhook" },
  { pattern: /\/webhooks?\/?$/i, template: "webhook" },
  { pattern: /\/api\/webhooks/i, template: "webhook" },
  { pattern: /\/github[-_]?webhook/i, template: "webhook" },
  { pattern: /\/gitlab[-_]?webhook/i, template: "webhook" },

  // Stripe/Payment webhooks
  { pattern: /\/stripe/i, template: "stripe-webhook" },
  { pattern: /\/payment/i, template: "stripe-webhook" },
  { pattern: /\/checkout/i, template: "stripe-webhook" },
  { pattern: /\/billing/i, template: "stripe-webhook" },
  { pattern: /\/invoice/i, template: "stripe-webhook" },

  // AWS Lambda / Serverless
  { pattern: /\/lambda/i, template: "lambda-config" },
  { pattern: /\/serverless/i, template: "lambda-config" },
  { pattern: /\/functions\/?$/i, template: "lambda-config" },
  { pattern: /\/.netlify\/functions/i, template: "lambda-config" },
  { pattern: /\/api\/lambda/i, template: "lambda-config" },

  // CloudFormation / CDK
  { pattern: /\/cloudformation/i, template: "cfn-stack" },
  { pattern: /\/cdk\.out/i, template: "cfn-stack" },
  { pattern: /\/stack\/?$/i, template: "cfn-stack" },
  { pattern: /\/stacks\/?$/i, template: "cfn-stack" },

  // ACME / Let's Encrypt challenge
  { pattern: /\.well-known\/acme-challenge/i, template: "acme-challenge" },
  { pattern: /\.well-known\/pki-validation/i, template: "acme-challenge" },

  // Scanner sitemap (internal variant)
  { pattern: /\/sitemap[-_]?internal/i, template: "scanner-sitemap-full" },
  { pattern: /\/sitemap[-_]?all/i, template: "scanner-sitemap-full" },
  { pattern: /\/sitemap[-_]?debug/i, template: "scanner-sitemap-full" },

  // Calendar invite
  { pattern: /\/calendar\/?$/i, template: "calendar-invite" },
  { pattern: /\/meeting\/?$/i, template: "calendar-invite" },
  { pattern: /\/interview\/?$/i, template: "calendar-invite" },
  { pattern: /\/schedule\/?$/i, template: "calendar-invite" },
  { pattern: /\/invite\.ics$/i, template: "calendar-invite" },
  { pattern: /\.well-known\/caldav/i, template: "calendar-invite" },

  // .NET error logging (ELMAH, Trace)
  { pattern: /\/elmah\.axd/i, template: "dotnet-error-log" },
  { pattern: /\/elmah\/?$/i, template: "dotnet-error-log" },
  { pattern: /\/trace\.axd/i, template: "dotnet-error-log" },
  { pattern: /\/errorlog/i, template: "dotnet-error-log" },

  // WebLogic Console
  { pattern: /\/wls-wsat/i, template: "weblogic-console" },
  { pattern: /\/ws_utc/i, template: "weblogic-console" },
  { pattern: /\/_async/i, template: "weblogic-console" },
  { pattern: /\/bea_wls/i, template: "weblogic-console" },

  // WordPress content directories
  { pattern: /\/wp-content\/uploads/i, template: "wp-content-listing" },
  { pattern: /\/wp-content\/backup/i, template: "wp-content-listing" },
  { pattern: /\/wp-content\/cache/i, template: "wp-content-listing" },
  { pattern: /\/wp-includes\/?$/i, template: "wp-content-listing" },
  { pattern: /\/uploads\/?$/i, template: "wp-content-listing" },

  // browserconfig.xml
  { pattern: /\/browserconfig\.xml/i, template: "browserconfig" },
  { pattern: /\/IEConfig\.xml/i, template: "browserconfig" },

  // GPC (Global Privacy Control)
  { pattern: /\.well-known\/gpc\.json/i, template: "gpc-json" },

  // Puzzle / challenge / ARG
  { pattern: /\/puzzle\/?$/i, template: "puzzle" },
  { pattern: /\/challenge\/?$/i, template: "puzzle" },
  { pattern: /\/ctf\/?$/i, template: "puzzle" },
  { pattern: /\/decode\/?$/i, template: "puzzle" },
  { pattern: /\/riddle\/?$/i, template: "puzzle" },

  // ColdFusion
  { pattern: /\/CFIDE/i, template: "coldfusion-admin" },
  { pattern: /\/cfide/i, template: "coldfusion-admin" },
  { pattern: /\/cf_scripts/i, template: "coldfusion-admin" },
  { pattern: /\/cfcache/i, template: "coldfusion-admin" },

  // Spring Boot error page
  { pattern: /\/error\/local/i, template: "spring-boot-error" },

  // CGI printenv
  { pattern: /\/cgi-bin\/printenv/i, template: "cgi-printenv" },
  { pattern: /\/cgi-bin\/test-cgi/i, template: "cgi-printenv" },
  { pattern: /\/cgi-bin\/env/i, template: "cgi-printenv" },
  { pattern: /\/printenv/i, template: "cgi-printenv" },

  // Liferay
  { pattern: /\/api\/jsonws/i, template: "liferay-api" },
  { pattern: /\/c\/portal/i, template: "liferay-api" },
  { pattern: /\/liferay/i, template: "liferay-api" },

  // DNT policy
  { pattern: /\.well-known\/dnt-policy/i, template: "dnt-policy" },
  { pattern: /\.well-known\/dnt/i, template: "dnt-policy" },

  // Stack traces — error pages with leaked internal paths
  { pattern: /\/error\/?$/i, template: "php-stack-trace" },
  { pattern: /\/fatal\/?$/i, template: "php-stack-trace" },
  { pattern: /\/exception\/?$/i, template: "php-stack-trace" },
  { pattern: /\/500\/?$/, template: "php-stack-trace" },
  { pattern: /\/trace\/?$/i, template: "python-stack-trace" },
  { pattern: /\/traceback\/?$/i, template: "python-stack-trace" },
  { pattern: /\/debug\/default\//, template: "python-stack-trace" },

  // GraphQL introspection — scanners always try this
  { pattern: /\/graphql.*introspect/i, template: "graphql-introspection" },
  { pattern: /\/__schema/i, template: "graphql-introspection" },
  { pattern: /\/graphql\?query=.*__schema/i, template: "graphql-introspection" },

  // Webpack/build chunks — source code leaks
  { pattern: /\/static\/js\/.*\.chunk\.js/i, template: "webpack-chunk" },
  { pattern: /\/dist\/.*\.bundle\.js/i, template: "webpack-chunk" },
  { pattern: /\/build\/static\/js\//i, template: "webpack-chunk" },
  { pattern: /\/chunks\//i, template: "webpack-chunk" },
  { pattern: /\/_next\/static\/chunks\//i, template: "webpack-chunk" },

  // Heap dump — JVM memory dump endpoints
  { pattern: /\/heapdump/i, template: "heap-dump" },
  { pattern: /\/heap\/?$/i, template: "heap-dump" },
  { pattern: /\/actuator\/heapdump/i, template: "heap-dump" },
  { pattern: /\/jolokia/i, template: "heap-dump" },
  { pattern: /\/threaddump/i, template: "heap-dump" },

  // Cloud metadata — SSRF targets
  { pattern: /\/latest\/meta-data/i, template: "cloud-metadata" },
  { pattern: /\/metadata\/v1/i, template: "cloud-metadata" },
  { pattern: /\/metadata\/instance/i, template: "cloud-metadata" },
  { pattern: /\/computeMetadata/i, template: "cloud-metadata" },
  { pattern: /\/instance-identity/i, template: "cloud-metadata" },
  { pattern: /\/user-data\/?$/i, template: "cloud-metadata" },
  { pattern: /\/iam\/security-credentials/i, template: "cloud-metadata" },

  // Prometheus exporter (more specific than generic /metrics)
  { pattern: /\/node_exporter/i, template: "prometheus-exporter" },
  { pattern: /\/blackbox/i, template: "prometheus-exporter" },
  { pattern: /\/cadvisor/i, template: "prometheus-exporter" },

  // --- Lower confidence: broad patterns last ---
  { pattern: /\.php\.(bak|old|save|swp|txt|~|orig|dist|backup|original)$/, template: "wp-config" },
  { pattern: /\.conf\.(bak|old|save)$/, template: "nginx-conf" },
  { pattern: /\.ini\.(bak|old)$/, template: "php-ini" },
  { pattern: /\.xml\.(bak|old)$/, template: "web-config" },
  { pattern: /\.(cfg|conf|cnf|ini)$/, template: "php-ini" },

  // --- Modern DevOps platforms ---

  // ArgoCD
  { pattern: /\/argocd/i, template: "argocd" },
  { pattern: /\/argo\/api/i, template: "argocd" },
  { pattern: /\/argo-cd/i, template: "argocd" },

  // Backstage (Spotify developer portal)
  { pattern: /\/backstage/i, template: "backstage" },
  { pattern: /\/catalog-info\.yaml/i, template: "backstage" },

  // Portainer
  { pattern: /\/portainer/i, template: "portainer" },
  { pattern: /\/api\/endpoints$/i, template: "portainer" },

  // Rancher
  { pattern: /\/rancher/i, template: "rancher" },
  { pattern: /\/v3\/settings/i, template: "rancher" },

  // Harbor (container registry)
  { pattern: /\/harbor/i, template: "harbor" },
  { pattern: /\/v2\/_catalog/i, template: "harbor" },
  { pattern: /\/v2\/.*\/tags/i, template: "harbor" },

  // Kubernetes Dashboard
  { pattern: /\/kubernetes-dashboard/i, template: "k8s-dashboard" },
  { pattern: /\/dashboard\/api/i, template: "k8s-dashboard" },

  // Apache Airflow
  { pattern: /\/airflow/i, template: "airflow" },
  { pattern: /\/api\/v1\/dags/i, template: "airflow" },
  { pattern: /\/flower/i, template: "airflow" },

  // HashiCorp Nomad
  { pattern: /\/nomad/i, template: "nomad" },
  { pattern: /\/v1\/jobs$/i, template: "nomad" },
  { pattern: /\/v1\/allocations/i, template: "nomad" },
  { pattern: /\/v1\/agent\/self/i, template: "nomad" },

  // Keycloak
  { pattern: /\/auth\/realms/i, template: "keycloak" },
  { pattern: /\/auth\/admin/i, template: "keycloak" },
  { pattern: /\/keycloak/i, template: "keycloak" },

  // GitLab API
  { pattern: /\/api\/v4\/projects/i, template: "gitlab-api" },
  { pattern: /\/api\/v4\/users/i, template: "gitlab-api" },
  { pattern: /\/-\/graphql/i, template: "gitlab-api" },
  { pattern: /\/gitlab/i, template: "gitlab-api" },

  // Metabase
  { pattern: /\/metabase/i, template: "metabase" },
  { pattern: /\/api\/session$/i, template: "metabase" },
  { pattern: /\/api\/database$/i, template: "metabase" },

  // Zipkin
  { pattern: /\/zipkin/i, template: "zipkin" },
  { pattern: /\/api\/v2\/traces/i, template: "zipkin" },
  { pattern: /\/api\/v2\/spans/i, template: "zipkin" },

  // Jaeger
  { pattern: /\/jaeger/i, template: "jaeger" },
  { pattern: /\/api\/traces$/i, template: "jaeger" },
  { pattern: /\/api\/services$/i, template: "jaeger" },

  // Ghost CMS
  { pattern: /\/ghost\/api/i, template: "ghost-cms" },
  { pattern: /\/ghost\/admin/i, template: "ghost-cms" },
  { pattern: /\/ghost\/$/i, template: "ghost-cms" },

  // Supabase
  { pattern: /\/rest\/v1\//i, template: "supabase" },
  { pattern: /\/auth\/v1\//i, template: "supabase" },
  { pattern: /\/supabase/i, template: "supabase" },

  // Hasura
  { pattern: /\/v1\/graphql$/i, template: "hasura" },
  { pattern: /\/hasura/i, template: "hasura" },
  { pattern: /\/v1alpha1/i, template: "hasura" },

  // WireGuard
  { pattern: /\/wireguard/i, template: "wireguard-conf" },
  { pattern: /\/wg0\.conf/i, template: "wireguard-conf" },
  { pattern: /\/peer\.conf/i, template: "wireguard-conf" },

  // DNS-over-HTTPS
  { pattern: /\/dns-query/i, template: "dns-query" },

  // Kafka UI
  { pattern: /\/kafka-ui/i, template: "kafka-ui" },
  { pattern: /\/api\/clusters$/i, template: "kafka-ui" },

  // N8n workflow automation
  { pattern: /\/n8n/i, template: "n8n" },
  { pattern: /\/rest\/workflows/i, template: "n8n" },

  // Terraform registry discovery
  { pattern: /\/\.well-known\/terraform\.json/i, template: "terraform-discovery" },

  // CalDAV / CardDAV
  { pattern: /\/\.well-known\/caldav/i, template: "caldav" },
  { pattern: /\/\.well-known\/carddav/i, template: "carddav" },

  // Gitpod / Codespaces / DevContainers
  { pattern: /\.gitpod\.yml/i, template: "backstage" },
  { pattern: /\.devcontainer/i, template: "docker-compose" },
  { pattern: /\/codespace/i, template: "backstage" },

  // Renovate / Dependabot
  { pattern: /renovate\.json/i, template: "config-yaml" },
  { pattern: /dependabot\.yml/i, template: "ci-config" },

  // EditorConfig / Prettier / ESLint
  { pattern: /\.editorconfig/i, template: "config-yaml" },
  { pattern: /\.prettierrc/i, template: "config-yaml" },
  { pattern: /\.eslintrc/i, template: "config-yaml" },
  { pattern: /\.stylelintrc/i, template: "config-yaml" },

  // Turborepo / Nx
  { pattern: /turbo\.json/i, template: "package-json" },
  { pattern: /nx\.json/i, template: "package-json" },

  // Pulumi
  { pattern: /Pulumi\./i, template: "terraform-vars" },
  { pattern: /\/pulumi/i, template: "terraform-state" },

  // Spacelift / Env0
  { pattern: /\.spacelift/i, template: "ci-config" },

  // Sealed secrets / SOPS
  { pattern: /sealed-secret/i, template: "kube-secrets" },
  { pattern: /\.sops\.yaml/i, template: "config-yaml" },
  { pattern: /sops\.json/i, template: "credentials-json" },

  // Tekton / Argo Workflows
  { pattern: /\/tekton/i, template: "ci-config" },
  { pattern: /\/argo-workflows/i, template: "argocd" },

  // Istio / Envoy / Linkerd
  { pattern: /\/istio/i, template: "kube-config" },
  { pattern: /\/envoy/i, template: "nginx-conf" },
  { pattern: /\/linkerd/i, template: "kube-config" },

  // Falco / OPA / Kyverno (security)
  { pattern: /\/falco/i, template: "config-yaml" },
  { pattern: /\/opa\//i, template: "config-yaml" },
  { pattern: /\/kyverno/i, template: "kube-config" },

  // Backstage/Spotify catalog
  { pattern: /catalog-info\.yaml/i, template: "backstage" },
  { pattern: /mkdocs\.yml/i, template: "backstage" },

  // Thanos / Cortex / Loki / Tempo (observability)
  { pattern: /\/thanos/i, template: "prometheus-metrics" },
  { pattern: /\/cortex/i, template: "prometheus-metrics" },
  { pattern: /\/loki\/api/i, template: "prometheus-metrics" },
  { pattern: /\/tempo\/api/i, template: "zipkin" },

  // Crossplane / KubeVela
  { pattern: /\/crossplane/i, template: "kube-config" },
  { pattern: /\/kubevela/i, template: "kube-config" },

  // Karpenter / Cluster Autoscaler
  { pattern: /\/karpenter/i, template: "kube-config" },

  // Flux CD
  { pattern: /\/flux/i, template: "argocd" },
  { pattern: /gotk-components/i, template: "argocd" },

  // User enumeration
  { pattern: /\/api\/users\/\d+\/?$/i, template: "api-response" },
  { pattern: /\/api\/user\/\d+\/?$/i, template: "api-response" },
  { pattern: /\/users\/\d+\/?$/i, template: "api-response" },
  { pattern: /\/user\/\d+\/?$/i, template: "api-response" },

  // Search endpoints
  { pattern: /\/search\/?$/i, template: "api-response" },
  { pattern: /\/query\/?$/i, template: "api-response" },
  { pattern: /\/find\/?$/i, template: "api-response" },
  { pattern: /\/lookup\/?$/i, template: "api-response" },

  // Session / auth flow
  { pattern: /\/logout\/?$/i, template: "admin-login" },
  { pattern: /\/signout\/?$/i, template: "admin-login" },
  { pattern: /\/sign-out\/?$/i, template: "admin-login" },
  { pattern: /\/session\/?$/i, template: "token-endpoint" },
  { pattern: /\/me\/?$/i, template: "api-response" },
  { pattern: /\/whoami\/?$/i, template: "api-response" },
  { pattern: /\/userinfo\/?$/i, template: "api-response" },

  // Password reset
  { pattern: /\/forgot-password\/?$/i, template: "admin-login" },
  { pattern: /\/reset-password\/?$/i, template: "admin-login" },
  { pattern: /\/password-reset\/?$/i, template: "admin-login" },
  { pattern: /\/recover\/?$/i, template: "admin-login" },
  { pattern: /\/api\/password/i, template: "token-endpoint" },

  // 2FA / MFA
  { pattern: /\/2fa\/?$/i, template: "api-response" },
  { pattern: /\/mfa\/?$/i, template: "api-response" },
  { pattern: /\/totp\/?$/i, template: "api-response" },
  { pattern: /\/otp\/?$/i, template: "api-response" },
  { pattern: /\/verify-code\/?$/i, template: "api-response" },
  { pattern: /\/two-factor\/?$/i, template: "api-response" },

  // Registration
  { pattern: /\/register\/?$/i, template: "admin-login" },
  { pattern: /\/signup\/?$/i, template: "admin-login" },
  { pattern: /\/sign-up\/?$/i, template: "admin-login" },
  { pattern: /\/api\/register\/?$/i, template: "api-response" },

  // Status page
  { pattern: /\/statuspage\/?$/i, template: "status-page" },
  { pattern: /\/system-status\/?$/i, template: "status-page" },
  { pattern: /\/uptime\/?$/i, template: "status-page" },

  // SAML/SSO
  { pattern: /\/saml\/?$/i, template: "oidc-discovery" },
  { pattern: /\/sso\/?$/i, template: "oidc-discovery" },
  { pattern: /\/auth\/saml/i, template: "oidc-discovery" },
  { pattern: /\/sso\/login/i, template: "admin-login" },

  // MTA-STS
  { pattern: /\.well-known\/mta-sts\.txt/i, template: "mta-sts" },

  // Service worker
  { pattern: /\/sw\.js$/i, template: "service-worker" },
  { pattern: /\/service-worker\.js$/i, template: "service-worker" },
  { pattern: /\/serviceworker\.js$/i, template: "service-worker" },

  // gRPC
  { pattern: /\/grpc\./i, template: "grpc-reflection" },
  { pattern: /\/grpc-web/i, template: "grpc-reflection" },
  { pattern: /\/grpc$/i, template: "grpc-reflection" },

  // Prometheus alert rules
  { pattern: /\/api\/v1\/rules$/i, template: "prometheus-rules" },
  { pattern: /\/api\/v1\/alerts$/i, template: "prometheus-rules" },
  { pattern: /\/alertmanager/i, template: "prometheus-rules" },

  // Kubernetes RBAC
  { pattern: /\/apis\/rbac/i, template: "k8s-rbac" },
  { pattern: /\/apis\/authorization/i, template: "k8s-rbac" },
  { pattern: /\/clusterrolebindings/i, template: "k8s-rbac" },

  // OpenTelemetry
  { pattern: /\/otel\/?$/i, template: "otel-config" },
  { pattern: /\/opentelemetry/i, template: "otel-config" },
  { pattern: /\/v1\/traces$/i, template: "otel-config" },
  { pattern: /\/v1\/metrics$/i, template: "otel-config" },

  // Composer (PHP)
  { pattern: /\/composer\.json$/i, template: "composer-json" },
  { pattern: /\/composer\.lock$/i, template: "composer-json" },

  // Go modules
  { pattern: /\/go\.mod$/i, template: "go-mod" },
  { pattern: /\/go\.sum$/i, template: "go-mod" },

  // Python
  { pattern: /\/requirements\.txt$/i, template: "requirements-txt" },
  { pattern: /\/requirements[\.\-](dev|prod|base|test)\.txt$/i, template: "requirements-txt" },
  { pattern: /\/Pipfile$/i, template: "requirements-txt" },
  { pattern: /\/Pipfile\.lock$/i, template: "requirements-txt" },
  { pattern: /\/pip\.conf$/i, template: "pip-conf" },
  { pattern: /\/\.pip\/pip\.conf$/i, template: "pip-conf" },
  { pattern: /\/pyproject\.toml$/i, template: "requirements-txt" },

  // Build files
  { pattern: /\/Makefile$/i, template: "makefile" },
  { pattern: /\/makefile$/i, template: "makefile" },
  { pattern: /\/GNUmakefile$/i, template: "makefile" },

  // Rust
  { pattern: /\/Cargo\.toml$/i, template: "cargo-toml" },
  { pattern: /\/Cargo\.lock$/i, template: "cargo-toml" },

  // Java/Gradle
  { pattern: /\/gradle\.properties$/i, template: "gradle-properties" },
  { pattern: /\/build\.gradle$/i, template: "gradle-properties" },
  { pattern: /\/settings\.gradle$/i, template: "gradle-properties" },
  { pattern: /\/gradle-wrapper\.properties$/i, template: "gradle-properties" },

  // Redis
  { pattern: /\/dump\.rdb$/i, template: "redis-dump" },
  { pattern: /\/redis\/dump/i, template: "redis-dump" },
  { pattern: /\/appendonly\.aof$/i, template: "redis-dump" },

  // MySQL
  { pattern: /\/my\.cnf$/i, template: "mysql-cnf" },
  { pattern: /\/\.my\.cnf$/i, template: "mysql-cnf" },
  { pattern: /\/mysql\/my\.cnf$/i, template: "mysql-cnf" },

  // Caddy
  { pattern: /\/Caddyfile$/i, template: "caddyfile" },
  { pattern: /\/caddy\/Caddyfile$/i, template: "caddyfile" },

  // Supervisor
  { pattern: /\/supervisord\.conf$/i, template: "supervisor-conf" },
  { pattern: /\/supervisor\.conf$/i, template: "supervisor-conf" },
  { pattern: /\/supervisord\.d\//i, template: "supervisor-conf" },

  // PM2
  { pattern: /\/ecosystem\.config\.(js|cjs|mjs)$/i, template: "pm2-ecosystem" },

  // SSH config
  { pattern: /\/sshd_config$/i, template: "sshd-config" },
  { pattern: /\/ssh_config$/i, template: "sshd-config" },
  { pattern: /\/\.ssh\/config$/i, template: "sshd-config" },

  // Firewall
  { pattern: /\/iptables\.(rules|save|conf)$/i, template: "iptables-rules" },
  { pattern: /\/firewall\.rules$/i, template: "iptables-rules" },
  { pattern: /\/ufw\/(user|before|after)\.rules$/i, template: "iptables-rules" },

  // Crontab
  { pattern: /\/crontab$/i, template: "crontab" },
  { pattern: /\/cron\.d\//i, template: "crontab" },
  { pattern: /\/cron\.(daily|hourly|weekly|monthly)\//i, template: "crontab" },

  // System files
  { pattern: /\/etc\/fstab$/i, template: "fstab" },
  { pattern: /\/fstab$/i, template: "fstab" },
  { pattern: /\/etc\/shadow$/i, template: "shadow-file" },
  { pattern: /\/shadow$/i, template: "shadow-file" },
  { pattern: /\/etc\/passwd$/i, template: "shadow-file" },

  // AWS config
  { pattern: /\/\.aws\/config$/i, template: "aws-config" },
  { pattern: /\/aws\/config$/i, template: "aws-config" },

  // GCloud config
  { pattern: /\/\.config\/gcloud/i, template: "gcloud-config" },
  { pattern: /\/gcloud.*\.json$/i, template: "gcloud-config" },
  { pattern: /\/application_default_credentials\.json$/i, template: "gcloud-config" },

  // Kubeconfig
  { pattern: /\/\.kube\/config$/i, template: "kubeconfig" },
  { pattern: /\/kubeconfig$/i, template: "kubeconfig" },
  { pattern: /\/kube\.config$/i, template: "kubeconfig" },

  // Robots/sitemap variants
  { pattern: /\/robots_disallow/i, template: "robots-bak" },

  // --- File-extension catch-alls (scanners only — no normal user types .php URLs) ---
  { pattern: /\.php\d?$/i, template: "phpGeneric" },
  { pattern: /\.aspx?$/i, template: "aspGeneric" },
  { pattern: /\.jsp$/i, template: "jspGeneric" },
  { pattern: /\.cfm$/i, template: "cfmGeneric" },
  { pattern: /\.cgi$/i, template: "cgiGeneric" },
  { pattern: /\.swf$/i, template: "flashRedirect" },
  { pattern: /\.(inc|old|bak|save|orig|backup|copy|~)$/i, template: "txtGeneric" },
  { pattern: /\.(log|out|err)$/i, template: "txtGeneric" },
  { pattern: /\.(sql|gz|tar|zip|rar|7z|tgz|bz2)$/i, template: "txtGeneric" },
  { pattern: /\.(dat|db|sqlite|mdb)$/i, template: "txtGeneric" },
  { pattern: /\.(pl|py|rb|sh|bash|csh|ksh)$/i, template: "cgiGeneric" },
  { pattern: /\.(shtml|shtm|stm)$/i, template: "phpGeneric" },
  { pattern: /\.(do|action|jsf|faces)$/i, template: "jspGeneric" },
  // NOTE: No generic catch-all for clean paths like /anything or /foo/bar.
  // Those pass through to the real site. Only scanner-specific paths get responses.
];

export function matchPath(path) {
  const normalized = path.length > 1 ? path.replace(/\/+$/, "") : path;

  for (const rule of CLASSIFY_RULES) {
    if (rule.pattern.test(normalized)) return rule.template;
  }

  return null;
}

export function getRegisteredPathCount() {
  return CLASSIFY_RULES.length;
}
