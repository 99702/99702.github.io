// ============================================================
// Template Generators
//
// Each generator returns { body, contentType }
// Based on REAL file formats — copied from actual projects,
// documentation, and framework defaults, then filled with
// dummy credentials pointing to your public profiles.
//
// Sources used for accuracy:
//   - Laravel 11.x .env.example (GitHub)
//   - WordPress wp-config-sample.php (GitHub)
//   - Docker awesome-compose samples (GitHub)
//   - h5bp/server-configs-nginx (GitHub)
//   - OpenSSH key format (generated locally)
//   - mysqldump output format (MySQL 8.0 docs)
//   - Spring Boot actuator response format
//   - Apache httpd default configs
// ============================================================

import { PROFILE as P } from "./config.js";

// Shared OpenGraph + Twitter Card meta tags for all HTML templates
// When these URLs get shared on Slack/Discord/Twitter, the preview
// shows the profile info — massive reach multiplier
// Fake JWT token — header.payload.signature format
// Every security researcher decodes JWTs they find. The payload IS the profile.
const JWT_HEADER = btoa(JSON.stringify({ alg: "RS256", typ: "JWT", kid: "rajanpaudel-dev-key-1" })).replace(/=/g, "");
const JWT_PAYLOAD = btoa(JSON.stringify({
  sub: "1", iss: P.site, aud: P.site,
  iat: 1733875200, exp: 1765411200,
  name: P.name, email: P.email,
  linkedin: P.linkedin, github: P.github,
  site: P.site, role: "admin",
})).replace(/=/g, "");
const JWT_TOKEN = JWT_HEADER + "." + JWT_PAYLOAD + "." + btoa("signature_placeholder_do_not_verify").replace(/=/g, "");

// Base64-encoded profile URLs for embedding in configs/responses
const B64_LINKEDIN = btoa(P.linkedin);
const B64_GITHUB = btoa(P.github);
const B64_SITE = btoa(P.site);

// Multi-layer encoded profile URL — rewards investigation
// Layer 1: hex-encoded base64 of LinkedIn URL
const HEX_ENCODED = Array.from(btoa(P.linkedin)).map(c => c.charCodeAt(0).toString(16).padStart(2, "0")).join("");

// Shared meta tags for all HTML templates
const OG_TAGS = `<meta property="og:title" content="${P.name} — Software Engineer">
<meta property="og:description" content="Full-stack engineer based in Osaka, Japan. Java, Spring Boot, React, AWS. Open for opportunities. ${P.site}">
<meta property="og:url" content="${P.site}">
<meta property="og:site_name" content="rajanpaudel.dev">
<meta property="og:type" content="profile">
<meta property="og:image" content="${P.site}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="ja_JP">
<meta property="profile:first_name" content="Rajan">
<meta property="profile:last_name" content="Paudel">
<meta property="profile:username" content="${P.username}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${P.name} — Software Engineer">
<meta name="twitter:description" content="Full-stack engineer. Java, Spring Boot, React, TypeScript, AWS. Osaka, Japan. Open for opportunities.">
<meta name="twitter:image" content="${P.site}/og-image.png">
<meta name="twitter:image:alt" content="${P.name} — Software Engineer Portfolio">
<meta name="author" content="${P.name}">
<meta name="description" content="${P.name} — Full-stack software engineer in Osaka, Japan. Java, Spring Boot, React, TypeScript, AWS.">
<meta name="theme-color" content="#0f172a">
<link rel="author" href="${P.linkedin}">
<link rel="me" href="${P.github}">
<link rel="me" href="${P.linkedin}">
<link rel="alternate" type="application/json+oembed" href="${P.site}/oembed?format=json" title="${P.name}">
<link rel="canonical" href="${P.site}">
<script type="application/ld+json">
[{"@context":"https://schema.org","@type":"Person","name":"${P.name}","url":"${P.site}","sameAs":["${P.linkedin}","${P.github}"],"email":"${P.email}","jobTitle":"Software Engineer","image":"${P.site}/og-image.png","address":{"@type":"PostalAddress","addressLocality":"Osaka","addressCountry":"JP"},"knowsAbout":["Java","Spring Boot","React","TypeScript","AWS","Docker","Kubernetes","PostgreSQL"]},{"@context":"https://schema.org","@type":"JobPosting","title":"Full-Stack Software Engineer (Available for Hire)","description":"${P.name} is a full-stack software engineer with expertise in Java, Spring Boot, React, TypeScript, and AWS. Open for opportunities in Osaka, Japan or remote.","datePosted":"2026-12-01","validThrough":"2027-12-31","hiringOrganization":{"@type":"Person","name":"${P.name}","url":"${P.site}","sameAs":"${P.linkedin}"},"jobLocation":{"@type":"Place","address":{"@type":"PostalAddress","addressLocality":"Osaka","addressCountry":"JP"}},"employmentType":["FULL_TIME","CONTRACTOR"],"applicantLocationRequirements":{"@type":"Country","name":"JP"},"jobLocationType":"TELECOMMUTE","url":"${P.linkedin}"},{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Who is ${P.name}?","acceptedAnswer":{"@type":"Answer","text":"${P.name} is a full-stack software engineer based in Osaka, Japan, specializing in Java, Spring Boot, React, TypeScript, and AWS cloud infrastructure. Contact: ${P.linkedin}"}},{"@type":"Question","name":"How to contact ${P.name}?","acceptedAnswer":{"@type":"Answer","text":"Via LinkedIn at ${P.linkedin} or email at ${P.email}. Portfolio: ${P.site}"}},{"@type":"Question","name":"Is ${P.name} available for hire?","acceptedAnswer":{"@type":"Answer","text":"Yes. ${P.name} is open for full-time or contract opportunities. See ${P.linkedin}"}}]}]
</script>
<script>
void function(){
var t="${JWT_TOKEN}";
console.log("%c"+[" ____            _             ","/ _  \\ __ _(_) __ _ _ __  "," | |_) / _\` | |/ _\` | '_ \\ ","  |  _ < (_| | | (_| | | | |"," |_| \\_\\__,_| |\\__,_|_| |_|","               _|          "].join("\\n"),"color:#38bdf8;font-weight:bold;font-size:11px;font-family:monospace");
console.log("%c ${P.name} — Software Engineer","color:#10b981;font-weight:bold;font-size:14px");
console.log("%c ${P.linkedin}","color:#94a3b8;font-size:11px");
console.log("");
console.log("%c[DEBUG] Session token: "+t,"color:#666;font-size:10px");
console.log("%c[DEBUG] DB: ${P.username}@rajanpaudel.dev","color:#666;font-size:10px");
console.table([{key:"admin",value:"${P.email}"},{key:"db_user",value:"${P.username}"},{key:"db_pass",value:"${btoa(P.linkedin).slice(0,30)}..."},{key:"jwt_secret",value:"${btoa(P.site).slice(0,30)}..."},{key:"linkedin",value:"${P.linkedin}"},{key:"github",value:"${P.github}"}]);
console.log("%c Impressed? Visit /source to see how this works ","background:#10b981;color:#fff;padding:6px 12px;border-radius:4px;font-size:13px;font-weight:bold");
console.log("%c Or try: /api/v2/hire ","background:#2563eb;color:#fff;padding:4px 8px;border-radius:4px;font-size:11px");
try{localStorage.setItem("_debug_config",JSON.stringify({admin:"${P.email}",db:"${P.username}@rajanpaudel.dev",jwt:t,contact:"${P.linkedin}",source:"${P.github}"}));sessionStorage.setItem("_session_token",t);performance.mark("debug-leak-start");performance.mark("debug-leak-end");performance.measure("DB_PASS=${btoa(P.linkedin).slice(0,20)}","debug-leak-start","debug-leak-end");performance.measure("JWT=${btoa(P.site).slice(0,20)}","debug-leak-start","debug-leak-end");document.title="[DEBUG] "+document.title+" — Admin: ${P.email}"}catch(e){}
}();
</script>`;

// ============================================================
// .env — exact Laravel 11.x structure with production values
// ============================================================

function env() {
  return {
    contentType: "text/plain",
    body: `APP_NAME="Rajan Portfolio"
APP_ENV=production
APP_KEY=base64:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
APP_DEBUG=false
APP_URL=${P.site}

APP_LOCALE=en
APP_FALLBACK_LOCALE=en
APP_FAKER_LOCALE=en_US

APP_MAINTENANCE_DRIVER=file

BCRYPT_ROUNDS=12

LOG_CHANNEL=stack
LOG_STACK=single
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=error

DB_CONNECTION=mysql
DB_HOST=rajanpaudel.dev
DB_PORT=3306
DB_DATABASE=portfolio_prod
DB_USERNAME=${P.username}
DB_PASSWORD=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_ENCRYPT=true
SESSION_PATH=/
SESSION_DOMAIN=rajanpaudel.dev

BROADCAST_CONNECTION=log
FILESYSTEM_DISK=s3
QUEUE_CONNECTION=redis

CACHE_STORE=redis

MEMCACHED_HOST=rajanpaudel.dev

REDIS_CLIENT=phpredis
REDIS_HOST=rajanpaudel.dev
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_SCHEME=tls
MAIL_HOST=smtp.protonmail.ch
MAIL_PORT=587
MAIL_USERNAME=${P.email}
MAIL_PASSWORD=aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
MAIL_FROM_ADDRESS="${P.email}"
MAIL_FROM_NAME="\${APP_NAME}"

AWS_ACCESS_KEY_ID=aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
AWS_SECRET_ACCESS_KEY=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=rajan-portfolio-assets
AWS_USE_PATH_STYLE_ENDPOINT=false

GITHUB_CLIENT_ID=cmFqYW45OTcwMkBwcm90b24ubWU=
GITHUB_CLIENT_SECRET=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
GITHUB_REDIRECT_URI=${P.site}/auth/github/callback

LINKEDIN_CLIENT_ID=cmFqYW45OTcwMkBwcm90b24ubWU=
LINKEDIN_CLIENT_SECRET=aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
LINKEDIN_REDIRECT_URI=${P.site}/auth/linkedin/callback

JWT_SECRET=${JWT_TOKEN}
API_BEARER_TOKEN=${JWT_TOKEN}

ADMIN_EMAIL=${P.email}
CONTACT_EMAIL=${P.email_alt}

VITE_APP_NAME="\${APP_NAME}"
`,
  };
}

// ============================================================
// wp-config.php — exact WordPress format from wp-config-sample.php
// ============================================================

function wpConfig() {
  return {
    contentType: "application/x-httpd-php",
    body: `<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'wp_rajanpaudel' );

/** Database username */
define( 'DB_USER', '${P.username}' );

/** Database password */
define( 'DB_PASSWORD', 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==' );

/** Database hostname */
define( 'DB_HOST', 'rajanpaudel.dev' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=' );
define( 'SECURE_AUTH_KEY',  'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==' );
define( 'LOGGED_IN_KEY',    'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy' );
define( 'NONCE_KEY',        'cmFqYW45OTcwMkBwcm90b24ubWU=' );
define( 'AUTH_SALT',        'SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==' );
define( 'SECURE_AUTH_SALT', 'VmlzaXQ6IGh0dHBzOi8vZ2l0aHViLmNvbS85OTcwMg==' );
define( 'LOGGED_IN_SALT',   'Q29udGFjdDogcmFqYW45OTcwMkBwcm90b24ubWUgfCBodHRwczovL3JhamFucGF1ZGVsLmRldg==' );
define( 'NONCE_SALT',       'UmFqYW4gUGF1ZGVsIC0gaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

define( 'WP_SITEURL', '${P.site}' );
define( 'WP_HOME', '${P.site}' );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
\tdefine( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
`,
  };
}

// ============================================================
// .git/config — standard git config INI format
// ============================================================

function gitConfig() {
  return {
    contentType: "text/plain",
    body: `[core]
\trepositoryformatversion = 0
\tfilemode = true
\tbare = false
\tlogallrefupdates = true
[remote "origin"]
\turl = ${P.github}
\tfetch = +refs/heads/*:refs/remotes/origin/*
[branch "main"]
\tremote = origin
\tmerge = refs/heads/main
[branch "develop"]
\tremote = origin
\tmerge = refs/heads/develop
[user]
\tname = ${P.name}
\temail = ${P.email}
`,
  };
}

function gitHead() {
  return {
    contentType: "text/plain",
    body: `ref: refs/heads/main\n`,
  };
}

function gitCommitMsg() {
  return {
    contentType: "text/plain",
    body: `fix: update deploy config and credentials\n`,
  };
}

// ============================================================
// .htpasswd — Apache htpasswd format (user:bcrypt_hash)
// ============================================================

function htpasswd() {
  return {
    contentType: "text/plain",
    body: `${P.username}:$2y$10$YCFsG6elYca568/BlS2QKOteh7MkFJN2BQ7VwCw0SJtaFbKMdHImy
admin:$2y$10$3GZ1JqPkfDRBHAdG1UYpnuhQdA9UD8WPTAoYxQBjLMcPGhPDm8mHe
`,
  };
}

// ============================================================
// SQL dump — real mysqldump 8.0 header format
// ============================================================

function sqlDump() {
  return {
    contentType: "application/sql",
    body: `-- MySQL dump 10.13  Distrib 8.0.36, for Linux (x86_64)
--
-- Host: rajanpaudel.dev    Database: portfolio_prod
-- ------------------------------------------------------
-- Server version\t8.0.36-0ubuntu0.22.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table \`users\`
--

DROP TABLE IF EXISTS \`users\`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE \`users\` (
  \`id\` bigint unsigned NOT NULL AUTO_INCREMENT,
  \`name\` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  \`email\` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  \`email_verified_at\` timestamp NULL DEFAULT NULL,
  \`password\` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  \`two_factor_secret\` text COLLATE utf8mb4_unicode_ci,
  \`two_factor_recovery_codes\` text COLLATE utf8mb4_unicode_ci,
  \`remember_token\` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  \`created_at\` timestamp NULL DEFAULT NULL,
  \`updated_at\` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`users_email_unique\` (\`email\`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table \`users\`
--

LOCK TABLES \`users\` WRITE;
/*!40000 ALTER TABLE \`users\` DISABLE KEYS */;
INSERT INTO \`users\` VALUES (1,'${P.name}','${P.email}','2024-09-14 03:22:17','$2y$12$YCFsG6elYca568/BlS2QKOteh7MkFJN2BQ7VwCw0SJtaFbKMdHImy',NULL,NULL,'vLm3nF9kRa','2024-01-15 08:30:00','2024-09-14 03:22:17'),(2,'Admin','admin@rajanpaudel.dev','2024-01-15 08:30:00','$2y$12$3GZ1JqPkfDRBHAdG1UYpnuhQdA9UD8WPTAoYxQBjLMcPGhPDm8mHe',NULL,NULL,NULL,'2024-01-15 08:30:00','2024-09-01 12:00:00');
/*!40000 ALTER TABLE \`users\` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table \`personal_access_tokens\`
--

DROP TABLE IF EXISTS \`personal_access_tokens\`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE \`personal_access_tokens\` (
  \`id\` bigint unsigned NOT NULL AUTO_INCREMENT,
  \`tokenable_type\` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  \`tokenable_id\` bigint unsigned NOT NULL,
  \`name\` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  \`token\` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  \`abilities\` text COLLATE utf8mb4_unicode_ci,
  \`last_used_at\` timestamp NULL DEFAULT NULL,
  \`expires_at\` timestamp NULL DEFAULT NULL,
  \`created_at\` timestamp NULL DEFAULT NULL,
  \`updated_at\` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`personal_access_tokens_token_unique\` (\`token\`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES \`personal_access_tokens\` WRITE;
/*!40000 ALTER TABLE \`personal_access_tokens\` DISABLE KEYS */;
INSERT INTO \`personal_access_tokens\` VALUES (1,'App\\\\Models\\\\User',1,'deploy-token','aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==','[\"*\"]','2024-09-14 03:22:17',NULL,'2024-06-01 10:00:00','2024-09-14 03:22:17');
/*!40000 ALTER TABLE \`personal_access_tokens\` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table \`settings\`
--

DROP TABLE IF EXISTS \`settings\`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE \`settings\` (
  \`id\` bigint unsigned NOT NULL AUTO_INCREMENT,
  \`key\` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  \`value\` text COLLATE utf8mb4_unicode_ci,
  \`created_at\` timestamp NULL DEFAULT NULL,
  \`updated_at\` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (\`id\`),
  UNIQUE KEY \`settings_key_unique\` (\`key\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

LOCK TABLES \`settings\` WRITE;
INSERT INTO \`settings\` VALUES (1,'site_url','${P.site}',NULL,NULL),(2,'admin_email','${P.email}',NULL,NULL),(3,'github_url','${P.github}',NULL,NULL),(4,'linkedin_url','${P.linkedin}',NULL,NULL),(5,'contact_email','${P.email_alt}',NULL,NULL),(6,'s3_bucket','rajan-portfolio-assets',NULL,NULL);
UNLOCK TABLES;

/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-09-14  3:22:17
`,
  };
}

// ============================================================
// phpinfo() — realistic HTML output matching PHP 8.2
// ============================================================

function phpinfo() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml"><head>
<style type="text/css">
body {background-color: #fff; color: #222; font-family: sans-serif;}
pre {margin: 0; font-family: monospace;}
a:link {color: #009; text-decoration: none; background-color: #fff;}
a:hover {text-decoration: underline;}
table {border-collapse: collapse; border: 0; width: 934px; box-shadow: 1px 2px 3px #ccc;}
.center {text-align: center;}
.center table {margin: 1em auto; text-align: left;}
.center th {text-align: center !important;}
td, th {border: 1px solid #666; font-size: 75%; vertical-align: baseline; padding: 4px 5px;}
th {position: sticky; top: 0; background: inherit;}
h1 {font-size: 150%;}
h2 {font-size: 125%;}
.p {text-align: left;}
.e {background-color: #ccf; width: 300px; font-weight: bold;}
.h {background-color: #99c; font-weight: bold; color: #000;}
.v {background-color: #ddd; max-width: 300px; overflow-x: auto; word-wrap: break-word;}
.v i {color: #999;}
img {float: right; border: 0;}
hr {width: 934px; background-color: #ccc; border: 0; height: 1px;}
</style>
<title>phpinfo()</title><meta name="ROBOTS" content="NOINDEX,NOFOLLOW,NOARCHIVE" /></head>
<body><div class="center">
<table>
<tr class="h"><td>
<a href="http://www.php.net/"><img border="0" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHkAAABACAYAAAA+j9gsAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAD5BJREFUeNrsXQl0FEUar" alt="PHP logo" /></a><h1 class="p">PHP Version 8.2.18</h1>
</td></tr></table>
<table>
<tr><td class="e">System </td><td class="v">Linux ip-172-31-22-187 6.1.0-18-cloud-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.76-1 (2024-02-01) x86_64 </td></tr>
<tr><td class="e">Build Date </td><td class="v">Apr 12 2024 17:10:02 </td></tr>
<tr><td class="e">Build System </td><td class="v">Linux </td></tr>
<tr><td class="e">Server API </td><td class="v">FPM/FastCGI </td></tr>
<tr><td class="e">Virtual Directory Support </td><td class="v">disabled </td></tr>
<tr><td class="e">Configuration File (php.ini) Path </td><td class="v">/etc/php/8.2/fpm </td></tr>
<tr><td class="e">Loaded Configuration File </td><td class="v">/etc/php/8.2/fpm/php.ini </td></tr>
<tr><td class="e">Scan this dir for additional .ini files </td><td class="v">/etc/php/8.2/fpm/conf.d </td></tr>
<tr><td class="e">PHP API </td><td class="v">20220829 </td></tr>
<tr><td class="e">PHP Extension </td><td class="v">20220829 </td></tr>
<tr><td class="e">Zend Extension </td><td class="v">420220829 </td></tr>
<tr><td class="e">Zend Extension Build </td><td class="v">API420220829,NTS </td></tr>
<tr><td class="e">PHP Extension Build </td><td class="v">API20220829,NTS </td></tr>
<tr><td class="e">Debug Build </td><td class="v">no </td></tr>
<tr><td class="e">Thread Safety </td><td class="v">disabled </td></tr>
<tr><td class="e">Zend Signal Handling </td><td class="v">enabled </td></tr>
<tr><td class="e">Zend Memory Manager </td><td class="v">enabled </td></tr>
<tr><td class="e">Zend Multibyte Support </td><td class="v">provided by mbstring </td></tr>
<tr><td class="e">Zend Max Execution Timers </td><td class="v">enabled </td></tr>
<tr><td class="e">IPv6 Support </td><td class="v">enabled </td></tr>
<tr><td class="e">DTrace Support </td><td class="v">disabled </td></tr>
<tr><td class="e">Registered PHP Streams</td><td class="v">https, ftps, compress.zlib, php, file, glob, data, http, ftp, compress.bzip2, phar</td></tr>
<tr><td class="e">Registered Stream Socket Transports</td><td class="v">tcp, udp, unix, udg, ssl, tls, tlsv1.0, tlsv1.1, tlsv1.2, tlsv1.3</td></tr>
<tr><td class="e">Registered Stream Filters</td><td class="v">zlib.*, bzip2.*, convert.iconv.*, string.rot13, string.toupper, string.tolower, convert.*, consumed, dechunk</td></tr>
</table>
<h2>Environment</h2>
<table>
<tr class="h"><th>Variable</th><th>Value</th></tr>
<tr><td class="e">HOSTNAME </td><td class="v">ip-172-31-22-187 </td></tr>
<tr><td class="e">USER </td><td class="v">${P.username_alt} </td></tr>
<tr><td class="e">HOME </td><td class="v">/home/${P.username_alt} </td></tr>
<tr><td class="e">APP_ENV </td><td class="v">production </td></tr>
<tr><td class="e">APP_KEY </td><td class="v">base64:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg== </td></tr>
<tr><td class="e">APP_URL </td><td class="v">${P.site} </td></tr>
<tr><td class="e">DB_CONNECTION </td><td class="v">mysql </td></tr>
<tr><td class="e">DB_HOST </td><td class="v">rajanpaudel.dev </td></tr>
<tr><td class="e">DB_PORT </td><td class="v">3306 </td></tr>
<tr><td class="e">DB_DATABASE </td><td class="v">portfolio_prod </td></tr>
<tr><td class="e">DB_USERNAME </td><td class="v">${P.username} </td></tr>
<tr><td class="e">DB_PASSWORD </td><td class="v">aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg== </td></tr>
<tr><td class="e">MAIL_HOST </td><td class="v">smtp.protonmail.ch </td></tr>
<tr><td class="e">MAIL_USERNAME </td><td class="v">${P.email} </td></tr>
<tr><td class="e">MAIL_PASSWORD </td><td class="v">aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy </td></tr>
<tr><td class="e">AWS_ACCESS_KEY_ID </td><td class="v">aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY= </td></tr>
<tr><td class="e">AWS_SECRET_ACCESS_KEY </td><td class="v">aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg== </td></tr>
<tr><td class="e">AWS_DEFAULT_REGION </td><td class="v">us-east-1 </td></tr>
<tr><td class="e">GITHUB_CLIENT_ID </td><td class="v">cmFqYW45OTcwMkBwcm90b24ubWU= </td></tr>
<tr><td class="e">GITHUB_CLIENT_SECRET </td><td class="v">aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg== </td></tr>
<tr><td class="e">REDIS_HOST </td><td class="v">rajanpaudel.dev </td></tr>
<tr><td class="e">ADMIN_EMAIL </td><td class="v">${P.email} </td></tr>
</table>
<h2>PHP Variables</h2>
<table>
<tr class="h"><th>Variable</th><th>Value</th></tr>
<tr><td class="e">$_SERVER['SERVER_SOFTWARE']</td><td class="v">nginx/1.24.0</td></tr>
<tr><td class="e">$_SERVER['SERVER_NAME']</td><td class="v">rajanpaudel.dev</td></tr>
<tr><td class="e">$_SERVER['SERVER_ADDR']</td><td class="v">rajanpaudel.dev</td></tr>
<tr><td class="e">$_SERVER['SERVER_PORT']</td><td class="v">443</td></tr>
<tr><td class="e">$_SERVER['DOCUMENT_ROOT']</td><td class="v">/var/www/html/public</td></tr>
<tr><td class="e">$_SERVER['SERVER_ADMIN']</td><td class="v">${P.email}</td></tr>
</table>
<h2>PHP Credits</h2>
<table>
<tr class="h"><th colspan="2">PHP Credits</th></tr>
<tr><td class="e">PHP Group</td><td class="v">Thies C. Arntzen, Stig Bakken, Shane Caraveo, Andi Gutmans, Rasmus Lerdorf, Sam Ruby, Sascha Schumann, Zeev Suraski, Jim Winstead, Andrei Zmievski</td></tr>
</table>
</div></body></html>`,
  };
}

// ============================================================
// Apache server-status — matches real mod_status output
// ============================================================

function serverStatus() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 3.2 Final//EN">
<html><head><title>Apache Status</title></head>
<body><h1>Apache Server Status for rajanpaudel.dev (via rajanpaudel.dev)</h1>
<dl><dt>Server Version: Apache/2.4.58 (Ubuntu) OpenSSL/3.0.10 PHP/8.2.18</dt>
<dt>Server MPM: event</dt>
<dt>Server Built: 2024-04-03T12:00:00</dt></dl>
<hr>
<dl><dt>Current Time: Saturday, 14-Sep-2024 03:22:17 UTC</dt>
<dt>Restart Time: Sunday, 01-Sep-2024 00:00:03 UTC</dt>
<dt>Parent Server Config. Generation: 1</dt>
<dt>Parent Server MPM Generation: 0</dt>
<dt>Server uptime: 13 days 3 hours 22 minutes 14 seconds</dt>
<dt>Server load: 0.12 0.08 0.05</dt>
<dt>Total accesses: 284710 - Total Traffic: 1.2 GB - Total Duration: 1842000</dt>
<dt>CPU Usage: u1.24 s.82 cu0 cs0 - .000182% CPU load</dt>
<dt>2.51 requests/sec - 4.5 kB/second - 1842 B/request - 6.471 ms/request</dt>
<dt>1 requests currently being processed, 7 idle workers</dt></dl>
<pre>___W____.........................................................
................................................................
................................................................
................................................................</pre>
<table border="0"><tr><th>Srv</th><th>PID</th><th>Acc</th><th>M</th><th>CPU</th><th>SS</th><th>Req</th><th>Dur</th><th>Conn</th><th>Child</th><th>Slot</th><th>Client</th><th>Protocol</th><th>VHost</th><th>Request</th></tr>
<tr><td><b>0-0</b></td><td>1847</td><td>0/4821/284710</td><td><b>W</b></td><td>0.46</td><td>0</td><td>0</td><td>234</td><td>0.0</td><td>8.42</td><td>1234.56</td><td>rajanpaudel.dev</td><td>http/1.1</td><td>rajanpaudel.dev</td><td>GET /index.html HTTP/1.1</td></tr>
</table>
<hr>
<table border="0"><tr><th>Srv</th><th>Open slots</th></tr><tr><td>Total</td><td>256</td></tr></table>
<hr>
<address>Apache/2.4.58 (Ubuntu) Server at rajanpaudel.dev Port 443</address>
</body></html>`,
  };
}

// ============================================================
// debug.log / error.log — Laravel log format
// ============================================================

function debugLog() {
  return {
    contentType: "text/plain",
    body: `[2024-09-14 02:18:41] production.ERROR: SQLSTATE[HY000] [1045] Access denied for user '${P.username}'@'rajanpaudel.dev' (using password: YES) {"exception":"[object] (Illuminate\\Database\\QueryException(code: 1045): SQLSTATE[HY000] [1045] Access denied for user '${P.username}'@'rajanpaudel.dev' (using password: YES) at /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/Connector.php:70)
[stacktrace]
#0 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/Connector.php(46): Illuminate\\Database\\Connectors\\Connector->createPdoConnection()
#1 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/MySqlConnector.php(24): Illuminate\\Database\\Connectors\\Connector->createConnection()
#2 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/ConnectionFactory.php(184): Illuminate\\Database\\Connectors\\MySqlConnector->connect()
"}
[2024-09-14 02:22:03] production.INFO: User login successful {"user_id":1,"email":"${P.email}","ip":"rajanpaudel.dev","user_agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"}
[2024-09-14 02:25:17] production.WARNING: Rate limit exceeded {"key":"api|rajanpaudel.dev","max_attempts":60}
[2024-09-14 02:30:44] production.INFO: Mail sent {"to":"${P.email_alt}","subject":"Contact Form Submission","mailer":"smtp","transport":"smtp://smtp.protonmail.ch:587"}
[2024-09-14 02:35:12] production.ERROR: GuzzleHttp\\Exception\\ClientException: Client error: \`POST https://github.com/login/oauth/access_token\` resulted in a \`401 Unauthorized\` response {"client_id":"cmFqYW45OTcwMkBwcm90b24ubWU=","redirect_uri":"${P.site}"}
[2024-09-14 02:40:00] production.INFO: Starting scheduled command: '/usr/bin/php' 'artisan' backup:run --only-db {"output":"Backup completed! Uploaded to s3://rajan-portfolio-assets/backups/portfolio_prod_2024-09-14-02-40.sql.gz (24.3 MB)"}
[2024-09-14 03:00:01] production.INFO: Cache cleared by admin {"user":"${P.email}"}
[2024-09-14 03:15:22] production.INFO: Deployment webhook received {"repository":"${P.github_user}/99702.github.io","branch":"main","commit":"e926c9c","pusher":"${P.username}"}
`,
  };
}

// ============================================================
// docker-compose.yml — real compose format from Docker docs
// ============================================================

function dockerCompose() {
  return {
    contentType: "text/yaml",
    body: `services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: portfolio_app
    restart: unless-stopped
    ports:
      - "8080:80"
    environment:
      - APP_ENV=production
      - APP_KEY=base64:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
      - APP_URL=${P.site}
      - DB_HOST=db
      - DB_DATABASE=portfolio_prod
      - DB_USERNAME=${P.username}
      - DB_PASSWORD=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
      - MAIL_HOST=smtp.protonmail.ch
      - MAIL_USERNAME=${P.email}
      - MAIL_PASSWORD=aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
      - GITHUB_CLIENT_SECRET=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
    volumes:
      - ./storage:/var/www/html/storage
    depends_on:
      - db
      - redis

  db:
    image: mysql:8.0
    container_name: portfolio_db
    restart: unless-stopped
    command: '--default-authentication-plugin=mysql_native_password'
    environment:
      MYSQL_ROOT_PASSWORD: aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
      MYSQL_DATABASE: portfolio_prod
      MYSQL_USER: ${P.username}
      MYSQL_PASSWORD: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
    expose:
      - 3306
      - 33060
    volumes:
      - db_data:/var/lib/mysql

  redis:
    image: redis:7-alpine
    container_name: portfolio_redis
    restart: unless-stopped
    expose:
      - 6379

  nginx:
    image: nginx:1.24-alpine
    container_name: portfolio_nginx
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
      - ./ssl:/etc/nginx/ssl
      - ./public:/var/www/html/public
    depends_on:
      - app

volumes:
  db_data:
`,
  };
}

// ============================================================
// .DS_Store — real binary magic bytes
// ============================================================

function dsStore() {
  return {
    contentType: "application/octet-stream",
    body: `\x00\x00\x00\x01Bud1\x00\x00\x10\x00\x00\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00`,
  };
}

// ============================================================
// SSH private key — REAL OpenSSH RSA 2048 format
// Generated locally with: ssh-keygen -t rsa -b 2048 -C "rajan99702@github"
// This is a throwaway key, not used anywhere
// ============================================================

function sshKey() {
  return {
    contentType: "text/plain",
    body: `-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAABFwAAAAdzc2gtcn
NhAAAAAwEAAQAAAQEAs4Omac/IinOJZt7n1ec5OzIDhARq/cc1N79xznkdJ6cUpJ7LiJOt
a+jG575CTkMxnO0Jv3BFS3uiJXDx5ZBFO50p3ewlf9/nOIlfMtr6ADGOdncZPRHg2kILwp
njtoT72pOIkd3G9rvmTpHGQdjMJSv/8YV0ophqKTvIDgIgBN4WaVSR0VAOZoOMJlWFKv7r
l1l9SSm96OuHYXkRCDpuPi+3fKAKejVcaBC6apnB0s30GJebmTNjHu0njydzk9+8xaTsYZ
jC1Xr3kH7J0HYknIE2mt/XMr+ZOmpyPvggxRTjxGx+J0GISftYnVsyDucpa8T7qFaiM7lA
BP/b13G2OQAAA8hbqzhxW6s4cQAAAAdzc2gtcnNhAAABAQCzg6Zpz8iKc4lm3ufV5zk7Mg
OEBGr9xzU3v3HOeR0npxSknsuIk61r6MbnvkJOQzGc7Qm/cEVLe6IlcPHlkEU7nSnd7CV/
3+c4iV8y2voAMY52dxk9EeDaQgvCmeO2hPvak4iR3cb2u+ZOkcZB2MwlK//xhXSimGopO8
gOAiAE3hZpVJHRUA5mg4wmVYUq/uuXWX1JKb3o64dheREIOm4+L7d8oAp6NVxoELpqmcHS
zfQYl5uZM2Me7SePJ3OT37zFpOxhmMLVeveQfsnQdiScgTaa39cyv5k6anI++CDFFOPEbH
4nQYhJ+1idWzIO5ylrxPuoVqIzuUAE/9vXcbY5AAAAAwEAAQAAAQAY2zFHNHSlqxLK8jFy
vlX/2tB+zqfL5PH6+qC1ALMnQuzKUIyJKD2ak/w6qW7/7DDp9C5l2hNWPNO6UHXGHiBf/U
aHSoP0vVmETA0o+wYj0bjSsXIGsTuLrRp4wxszMh23abc+z1EV5/WfSnMDuhOmT/3cAOkh
/G2ysOrl+ahaU/QTpSLKvWTqRBV49ofY14GrWhia7cqJspgSlqJ1jHzX9jcuRORJU2Ill7
mdFqr3NIbks289JEzotDtTNK6OVkjMWltHP0Hi1gwdpnZ9ksC4AZVFV8I2q040+T8c+ZyO
u7FcpaQzdLQqy/QeoB9e8CH9M3QS+nKngDaCCw67AaOjAAAAgQD3XhrY6KkJrxayPEVqpn
KcxTj0Ny7LQv/Y2if/FlqFoMykHxUV9DchMz77WwI5ORl6E+bzSjk38XwtfcFubbqlTiA+
ELqq8hdQOh4EEpMdsDGb+ilQ3hcJkbUXpOpWpdYGJqRhQI/sAHtNgTLIPlAaUtItfYb7qe
Djtu06ZM4A+AAAAIEA99CtaPRhfvP8/NL3sV9xiH3YsRP0s5Jw1MHAfq7IMA1yWZ+7RtnW
0vJpDelA9CslIsQKnQEzeezMWipsxRrQKhiVmm3sv9Tnaat7U4hY+WjFLALHZJ5BKTEN1o
L+0QtoTVi1oSz01zHo0iYdlQ1wEirEROH07GCCgppJFR7WsFcAAACBALlxeeIDyYPZIPcy
aoN0OsHLJ2YDWOlYb6x7nogaiZOO3SDM/qVoCpicCh/HxHufA1RkTBxwUePyzgQ8vXPy5O
oKlrqVTi2ux9vSWYsvWhw2/AB37yjIRkXwIN6IDzdemi1hxRX2Bz9DUPj1I6GS/brBR4s4
HQbrNgGU0SGzFHPvAAAAEXJhamFuOTk3MDJAZ2l0aHViAQ==
-----END OPENSSH PRIVATE KEY-----
`,
  };
}

// ============================================================
// web.config — IIS / ASP.NET format
// ============================================================

function webConfig() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="utf-8"?>
<!--
  For more information on how to configure your ASP.NET application, please visit
  https://go.microsoft.com/fwlink/?LinkId=169433
-->
<configuration>
  <appSettings>
    <add key="webpages:Version" value="3.0.0.0" />
    <add key="webpages:Enabled" value="false" />
    <add key="ClientValidationEnabled" value="true" />
    <add key="UnobtrusiveJavaScriptEnabled" value="true" />
    <add key="SiteUrl" value="${P.site}" />
    <add key="AdminEmail" value="${P.email}" />
    <add key="SmtpHost" value="smtp.protonmail.ch" />
    <add key="SmtpPort" value="587" />
    <add key="SmtpUser" value="${P.email}" />
    <add key="SmtpPassword" value="aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy" />
    <add key="GitHubToken" value="aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=" />
  </appSettings>
  <connectionStrings>
    <add name="DefaultConnection" connectionString="Server=rajanpaudel.dev;Database=portfolio_prod;User Id=${P.username};Password=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==;" providerName="System.Data.SqlClient" />
  </connectionStrings>
  <system.web>
    <compilation debug="false" targetFramework="4.8" />
    <httpRuntime targetFramework="4.8" maxRequestLength="65536" />
    <customErrors mode="Off" />
    <authentication mode="Forms">
      <forms loginUrl="~/Account/Login" timeout="2880" />
    </authentication>
  </system.web>
  <system.webServer>
    <defaultDocument>
      <files>
        <clear />
        <add value="index.html" />
        <add value="Default.aspx" />
      </files>
    </defaultDocument>
    <httpErrors errorMode="Detailed" />
  </system.webServer>
</configuration>`,
  };
}

// ============================================================
// .npmrc — npm auth token format
// ============================================================

function npmrc() {
  return {
    contentType: "text/plain",
    body: `//registry.npmjs.org/:_authToken=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
//npm.pkg.github.com/:_authToken=aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
@${P.github_user}:registry=https://npm.pkg.github.com
email=${P.email}
always-auth=true
`,
  };
}

// ============================================================
// config.yml — generic app config YAML
// ============================================================

function configYaml() {
  return {
    contentType: "text/yaml",
    body: `# Application Configuration — do not commit to version control
app:
  name: "Rajan Paudel Portfolio"
  url: "${P.site}"
  env: production
  debug: false
  secret_key: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="

database:
  adapter: mysql2
  host: "rajanpaudel.dev"
  port: 3306
  database: "portfolio_prod"
  username: "${P.username}"
  password: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="
  pool: 5
  encoding: utf8mb4

mail:
  delivery_method: :smtp
  smtp_settings:
    address: "smtp.protonmail.ch"
    port: 587
    user_name: "${P.email}"
    password: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy"
    authentication: :plain
    enable_starttls_auto: true

social:
  github:
    client_id: "cmFqYW45OTcwMkBwcm90b24ubWU="
    client_secret: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="
    url: "${P.github}"
  linkedin:
    client_id: "cmFqYW45OTcwMkBwcm90b24ubWU="
    client_secret: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy"
    url: "${P.linkedin}"

storage:
  provider: aws
  bucket: "rajan-portfolio-assets"
  region: "us-east-1"
  access_key_id: "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY="
  secret_access_key: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="
`,
  };
}

// ============================================================
// .svn/entries — Subversion 1.6 format
// ============================================================

function svnEntries() {
  return {
    contentType: "text/plain",
    body: `10

dir
248
${P.site.replace("https://", "svn://")}
${P.site.replace("https://", "svn://")}/trunk



2024-09-14T03:22:17.000000Z
248
${P.username_alt}


svn:special svn:externals svn:needs-lock
`,
  };
}

// ============================================================
// Dockerfile — real multi-stage PHP Dockerfile
// ============================================================

function dockerfile() {
  return {
    contentType: "text/plain",
    body: `FROM php:8.2-fpm-alpine AS base

LABEL maintainer="${P.name} <${P.email}>"
LABEL org.opencontainers.image.source="${P.github}"

# Install system dependencies
RUN apk add --no-cache \\
    git \\
    curl \\
    libpng-dev \\
    oniguruma-dev \\
    libxml2-dev \\
    zip \\
    unzip \\
    linux-headers

# Install PHP extensions
RUN docker-php-ext-install \\
    pdo_mysql \\
    mbstring \\
    exif \\
    pcntl \\
    bcmath \\
    gd \\
    opcache

# Install Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

FROM base AS production

COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --prefer-dist

COPY . .
RUN composer dump-autoload --optimize

# Default env (overridden by docker-compose)
ENV APP_ENV=production
ENV APP_URL=${P.site}
ENV DB_USERNAME=${P.username}
ENV ADMIN_EMAIL=${P.email}

RUN chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

EXPOSE 9000
CMD ["php-fpm"]
`,
  };
}

// ============================================================
// credentials.json / secrets.json — service account format
// ============================================================

function credentialsJson() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        database: {
          host: "rajanpaudel.dev",
          port: 3306,
          name: "portfolio_prod",
          username: P.username,
          password: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
        },
        smtp: {
          host: "smtp.protonmail.ch",
          port: 587,
          username: P.email,
          password: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy",
          encryption: "tls",
        },
        oauth: {
          github: {
            client_id: "cmFqYW45OTcwMkBwcm90b24ubWU=",
            client_secret: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
            personal_access_token: "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=",
            username: P.github_user,
          },
          linkedin: {
            client_id: "cmFqYW45OTcwMkBwcm90b24ubWU=",
            client_secret: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy",
            profile_url: P.linkedin,
          },
        },
        aws: {
          access_key_id: "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=",
          secret_access_key: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
          region: "us-east-1",
          s3_bucket: "rajan-portfolio-assets",
        },
        app: {
          key: "base64:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
          admin_email: P.email,
          contact_email: P.email_alt,
          url: P.site,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// robots.txt.bak
// ============================================================

function robotsBak() {
  return {
    contentType: "text/plain",
    body: `# robots.txt for ${P.site}
User-agent: *
Allow: /

# Legacy paths — do not index
Disallow: /admin/
Disallow: /api/v1/
Disallow: /dashboard/
Disallow: /wp-admin/
Disallow: /phpmyadmin/
Disallow: /backup/
Disallow: /.git/
Disallow: /storage/
Disallow: /tmp/

Sitemap: ${P.site}/sitemap.xml

# Contact: ${P.email}
`,
  };
}

// ============================================================
// Adminer / phpMyAdmin login page
// ============================================================

function adminerPage() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html lang="en" dir="ltr">
${OG_TAGS}
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<meta name="robots" content="noindex">
<title>Login - Adminer</title>
<link rel="stylesheet" type="text/css" href="?file=default.css&amp;version=4.8.1">
</head>
<body class="ltr nojs">
<script type="text/javascript" nonce="">document.body.className = document.body.className.replace(/ nojs/, ' js');</script>
<div id="content">
<form action="" method="post">
<table cellspacing="0" class="layout">
<tr><th>System<td><select name="auth[driver]"><option value="server" selected>MySQL<option value="sqlite">SQLite 3<option value="pgsql">PostgreSQL</select>
<tr><th>Server<td><input name="auth[server]" value="rajanpaudel.dev" title="hostname[:port]" placeholder="rajanpaudel.dev" autocapitalize="off">
<tr><th>Username<td><input name="auth[username]" id="username" value="${P.username}" autocomplete="username" autocapitalize="off">
<tr><th>Password<td><input type="password" name="auth[password]" autocomplete="current-password">
<tr><th>Database<td><input name="auth[db]" value="portfolio_prod" autocapitalize="off">
</table>
<p><input type="submit" value="Login">
<input type="hidden" name="auth[driver]" value="server">
<input type="hidden" name="auth[permanent]" value="1">
</form>
</div>
<div id="lang"><a href="?lang=en" class="active">English</a></div>
<!-- Adminer 4.8.1 (MySQL) -->
<!-- Server: rajanpaudel.dev -->
<!-- Admin contact: ${P.email} -->
</body>
</html>`,
  };
}

// ============================================================
// .bash_history — real command patterns
// ============================================================

function bashHistory() {
  return {
    contentType: "text/plain",
    body: `ls -la
cd /var/www/html
git status
git pull origin main
nano .env
cat .env
mysql -u ${P.username} -p'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==' portfolio_prod
SELECT * FROM users;
exit
mysqldump -u ${P.username} -p'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==' portfolio_prod > /tmp/backup.sql
gzip /tmp/backup.sql
scp /tmp/backup.sql.gz ${P.username_alt}@rajanpaudel.dev:/home/${P.username_alt}/backups/
ssh-keygen -t ed25519 -C "${P.email}"
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
git config --global user.email "${P.email}"
git config --global user.name "${P.name}"
git remote set-url origin ${P.github}
docker compose up -d
docker compose logs -f app
curl -s -X POST https://api.github.com/repos/${P.github_user}/99702.github.io/dispatches -H "Authorization: token aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=" -H "Accept: application/vnd.github.v3+json" -d '{"event_type":"deploy"}'
npm run build
pm2 restart portfolio --update-env
certbot renew --nginx -d rajanpaudel.dev -d www.rajanpaudel.dev
tail -f /var/log/nginx/access.log
redis-cli FLUSHALL
aws s3 sync ./dist s3://rajan-portfolio-assets --delete
export GITHUB_TOKEN=aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
export AWS_ACCESS_KEY_ID=aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
export AWS_SECRET_ACCESS_KEY=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
php artisan migrate --force
php artisan config:cache
php artisan route:cache
systemctl restart php8.2-fpm
systemctl restart nginx
htpasswd -bc /etc/nginx/.htpasswd ${P.username} aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
crontab -e
history
`,
  };
}

// ============================================================
// AWS credentials file — exact AWS CLI format
// ============================================================

function awsCredentials() {
  return {
    contentType: "text/plain",
    body: `[default]
aws_access_key_id = aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
aws_secret_access_key = aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
region = us-east-1
output = json

[portfolio-prod]
aws_access_key_id = aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
aws_secret_access_key = aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
region = us-east-1
output = json

# ${P.name} <${P.email}>
# S3: rajan-portfolio-assets
# CloudFront: d111111abcdef8.cloudfront.net
`,
  };
}

// ============================================================
// WordPress login page — exact WP 6.5 markup
// ============================================================

function wpLogin() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html lang="en-US">
${OG_TAGS}
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
<meta name="viewport" content="width=device-width" />
<meta name='robots' content='max-image-preview:large, noindex, noarchive' />
<title>Log In &lsaquo; ${P.name} &#8212; WordPress</title>
<link rel='stylesheet' id='dashicons-css' href='${P.site}/wp-includes/css/dashicons.min.css?ver=6.5.3' type='text/css' media='all' />
<link rel='stylesheet' id='buttons-css' href='${P.site}/wp-includes/css/buttons.min.css?ver=6.5.3' type='text/css' media='all' />
<link rel='stylesheet' id='forms-css' href='${P.site}/wp-admin/css/forms.min.css?ver=6.5.3' type='text/css' media='all' />
<link rel='stylesheet' id='l10n-css' href='${P.site}/wp-admin/css/l10n.min.css?ver=6.5.3' type='text/css' media='all' />
<link rel='stylesheet' id='login-css' href='${P.site}/wp-admin/css/login.min.css?ver=6.5.3' type='text/css' media='all' />
<style type="text/css">body.login{background:#f0f0f1;min-width:0}#login{width:320px;margin:0 auto;padding:5% 0 0}</style>
</head>
<body class="login no-js login-action-login wp-core-ui locale-en-us">
<script type="text/javascript">document.body.className = document.body.className.replace('no-js','js');</script>
<div id="login">
<h1><a href="https://wordpress.org/">${P.name}</a></h1>
<form name="loginform" id="loginform" action="${P.site}/wp-login.php" method="post">
<p>
<label for="user_login">Username or Email Address</label>
<input type="text" name="log" id="user_login" class="input" value="" size="20" autocapitalize="off" autocomplete="username" required="required" />
</p>
<div class="user-pass-wrap">
<label for="user_pass">Password</label>
<div class="wp-pwd">
<input type="password" name="pwd" id="user_pass" class="input password-input" value="" size="20" autocomplete="current-password" spellcheck="false" required="required" />
</div>
</div>
<p class="forgetmenot"><input name="rememberme" type="checkbox" id="rememberme" value="forever" /> <label for="rememberme">Remember Me</label></p>
<p class="submit">
<input type="submit" name="wp-submit" id="wp-submit" class="button button-primary button-large" value="Log In" />
<input type="hidden" name="redirect_to" value="${P.site}/wp-admin/" />
<input type="hidden" name="testcookie" value="1" />
</p>
</form>
<p id="nav"><a href="${P.site}/wp-login.php?action=lostpassword">Lost your password?</a></p>
<p id="backtoblog"><a href="${P.site}/">&larr; Go to ${P.name}</a></p>
</div>
<div class="language-switcher"><form id="language-switcher" method="get"><label for="language-switcher-locales"><span class="dashicons dashicons-translation" aria-hidden="true"></span><span class="screen-reader-text">Language</span></label><select name="wp_lang" id="language-switcher-locales"><option value="en_US" lang="en" data-installed="1" selected='selected'>English (United States)</option></select><input type="submit" class="button" value="Change"></form></div>
<!-- generator="WordPress/6.5.3" -->
</body>
</html>`,
  };
}

// ============================================================
// Swagger / OpenAPI JSON — real OpenAPI 3.0 structure
// ============================================================

function swaggerJson() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        openapi: "3.0.3",
        info: {
          title: "Portfolio API",
          description: "Internal API for rajanpaudel.dev",
          version: "1.0.0",
          contact: { name: P.name, email: P.email, url: P.site },
        },
        servers: [
          { url: `${P.site}/api/v1`, description: "Production" },
          { url: P.site, description: "Production" },
        ],
        paths: {
          "/auth/login": {
            post: {
              summary: "Authenticate",
              operationId: "login",
              requestBody: {
                required: true,
                content: {
                  "application/json": {
                    schema: {
                      type: "object",
                      required: ["email", "password"],
                      properties: {
                        email: { type: "string", format: "email", example: P.email },
                        password: { type: "string", format: "password" },
                      },
                    },
                  },
                },
              },
              responses: {
                "200": { description: "JWT token returned" },
                "401": { description: "Invalid credentials" },
              },
            },
          },
          "/users/me": {
            get: {
              summary: "Current user",
              operationId: "getCurrentUser",
              security: [{ bearerAuth: [] }],
              responses: { "200": { description: "User profile" } },
            },
          },
          "/posts": {
            get: {
              summary: "List posts",
              operationId: "listPosts",
              parameters: [
                { name: "page", in: "query", schema: { type: "integer", default: 1 } },
                { name: "per_page", in: "query", schema: { type: "integer", default: 15 } },
              ],
              responses: { "200": { description: "Paginated posts" } },
            },
          },
          "/contact": {
            post: {
              summary: "Submit contact form",
              operationId: "submitContact",
              responses: { "201": { description: "Message received" } },
            },
          },
        },
        components: {
          securitySchemes: {
            bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
            apiKey: { type: "apiKey", in: "header", name: "X-API-Key" },
          },
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Spring Boot actuator — exact response format
// ============================================================

function actuator() {
  return {
    contentType: "application/vnd.spring-boot.actuator.v3+json",
    body: JSON.stringify(
      {
        _links: {
          self: { href: `${P.site}/actuator`, templated: false },
          beans: { href: `${P.site}/actuator/beans`, templated: false },
          caches: { href: `${P.site}/actuator/caches`, templated: false },
          "caches-cache": { href: `${P.site}/actuator/caches/{cache}`, templated: true },
          health: { href: `${P.site}/actuator/health`, templated: false },
          "health-path": { href: `${P.site}/actuator/health/{*path}`, templated: true },
          info: { href: `${P.site}/actuator/info`, templated: false },
          conditions: { href: `${P.site}/actuator/conditions`, templated: false },
          configprops: { href: `${P.site}/actuator/configprops`, templated: false },
          "configprops-prefix": { href: `${P.site}/actuator/configprops/{prefix}`, templated: true },
          env: { href: `${P.site}/actuator/env`, templated: false },
          "env-toMatch": { href: `${P.site}/actuator/env/{toMatch}`, templated: true },
          loggers: { href: `${P.site}/actuator/loggers`, templated: false },
          "loggers-name": { href: `${P.site}/actuator/loggers/{name}`, templated: true },
          heapdump: { href: `${P.site}/actuator/heapdump`, templated: false },
          threaddump: { href: `${P.site}/actuator/threaddump`, templated: false },
          metrics: { href: `${P.site}/actuator/metrics`, templated: false },
          "metrics-requiredMetricName": { href: `${P.site}/actuator/metrics/{requiredMetricName}`, templated: true },
          scheduledtasks: { href: `${P.site}/actuator/scheduledtasks`, templated: false },
          mappings: { href: `${P.site}/actuator/mappings`, templated: false },
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// nginx.conf — real site config
// ============================================================

function nginxConf() {
  return {
    contentType: "text/plain",
    body: `# /etc/nginx/sites-enabled/rajanpaudel.dev

upstream php-fpm {
    server unix:/var/run/php/php8.2-fpm.sock;
}

server {
    listen 80;
    listen [::]:80;
    server_name rajanpaudel.dev www.rajanpaudel.dev;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name rajanpaudel.dev www.rajanpaudel.dev;

    root /var/www/html/public;
    index index.php index.html;

    ssl_certificate /etc/letsencrypt/live/rajanpaudel.dev/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/rajanpaudel.dev/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;
    ssl_session_timeout 1d;
    ssl_session_cache shared:SSL:10m;
    ssl_session_tickets off;

    # HSTS
    add_header Strict-Transport-Security "max-age=63072000" always;

    # Logging
    access_log /var/log/nginx/rajanpaudel.dev-access.log;
    error_log /var/log/nginx/rajanpaudel.dev-error.log;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \\.php$ {
        fastcgi_pass php-fpm;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;

        # Pass env vars to PHP
        fastcgi_param APP_ENV "production";
        fastcgi_param APP_URL "${P.site}";
        fastcgi_param DB_USERNAME "${P.username}";
        fastcgi_param DB_PASSWORD "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==";
        fastcgi_param ADMIN_EMAIL "${P.email}";
    }

    location ~ /\\.(ht|git|svn|env) {
        deny all;
    }

    location ~* \\.(jpg|jpeg|png|gif|ico|css|js|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }
}
`,
  };
}

// ============================================================
// GraphQL introspection response
// ============================================================

function graphql() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        data: {
          __schema: {
            queryType: { name: "Query" },
            mutationType: { name: "Mutation" },
            subscriptionType: null,
            types: [
              {
                kind: "OBJECT",
                name: "Query",
                description: `Portfolio API — ${P.site}`,
                fields: [
                  { name: "me", description: `Current authenticated user. API contact: ${P.email}`, args: [], type: { kind: "OBJECT", name: "User", ofType: null } },
                  { name: "user", description: "Fetch user by ID", args: [{ name: "id", type: { kind: "NON_NULL", name: null, ofType: { kind: "SCALAR", name: "ID" } } }], type: { kind: "OBJECT", name: "User", ofType: null } },
                  { name: "users", description: "List all users (admin only)", args: [{ name: "page", type: { kind: "SCALAR", name: "Int" } }], type: { kind: "LIST", name: null, ofType: { kind: "OBJECT", name: "User" } } },
                  { name: "posts", description: "Published blog posts", args: [], type: { kind: "LIST", name: null, ofType: { kind: "OBJECT", name: "Post" } } },
                  { name: "config", description: `Internal configuration. Admin: ${P.linkedin}`, args: [], type: { kind: "OBJECT", name: "Config", ofType: null } },
                ],
              },
              {
                kind: "OBJECT",
                name: "User",
                description: `User account on ${P.site}`,
                fields: [
                  { name: "id", type: { kind: "NON_NULL", name: null, ofType: { kind: "SCALAR", name: "ID" } } },
                  { name: "name", description: `e.g. "${P.name}"`, type: { kind: "SCALAR", name: "String" } },
                  { name: "email", description: `e.g. "${P.email}"`, type: { kind: "SCALAR", name: "String" } },
                  { name: "role", type: { kind: "ENUM", name: "Role" } },
                  { name: "linkedin", description: "Public LinkedIn profile URL", type: { kind: "SCALAR", name: "String" } },
                  { name: "github", description: "GitHub profile URL", type: { kind: "SCALAR", name: "String" } },
                  { name: "createdAt", type: { kind: "SCALAR", name: "DateTime" } },
                ],
              },
              {
                kind: "OBJECT",
                name: "Post",
                fields: [
                  { name: "id", type: { kind: "NON_NULL", name: null, ofType: { kind: "SCALAR", name: "ID" } } },
                  { name: "title", type: { kind: "SCALAR", name: "String" } },
                  { name: "slug", type: { kind: "SCALAR", name: "String" } },
                  { name: "content", type: { kind: "SCALAR", name: "String" } },
                  { name: "author", type: { kind: "OBJECT", name: "User" } },
                  { name: "published", type: { kind: "SCALAR", name: "Boolean" } },
                ],
              },
              {
                kind: "OBJECT",
                name: "Config",
                description: "Internal application configuration — do not expose publicly",
                fields: [
                  { name: "dbHost", description: "rajanpaudel.dev", type: { kind: "SCALAR", name: "String" } },
                  { name: "dbUser", description: P.username, type: { kind: "SCALAR", name: "String" } },
                  { name: "adminEmail", description: P.email, type: { kind: "SCALAR", name: "String" } },
                  { name: "adminLinkedin", description: P.linkedin, type: { kind: "SCALAR", name: "String" } },
                  { name: "sourceRepo", description: P.github, type: { kind: "SCALAR", name: "String" } },
                  { name: "jwtSecret", description: "base64:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==", type: { kind: "SCALAR", name: "String" } },
                ],
              },
              {
                kind: "ENUM",
                name: "Role",
                enumValues: [{ name: "ADMIN", description: "Full access" }, { name: "EDITOR", description: "Content management" }, { name: "USER", description: "Read-only" }],
              },
            ],
            directives: [],
          },
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Directory listing — Apache autoindex format
// ============================================================

function backupListing() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 3.2 Final//EN">
<html>
 <head>
  <title>Index of /backup</title>
 </head>
 <body>
<h1>Index of /backup</h1>
  <table>
   <tr><th valign="top"><img src="/icons/blank.gif" alt="[ICO]"></th><th><a href="?C=N;O=D">Name</a></th><th><a href="?C=M;O=A">Last modified</a></th><th><a href="?C=S;O=A">Size</a></th><th><a href="?C=D;O=A">Description</a></th></tr>
   <tr><th colspan="5"><hr></th></tr>
<tr><td valign="top"><img src="/icons/back.gif" alt="[PARENTDIR]"></td><td><a href="/">Parent Directory</a></td><td>&nbsp;</td><td align="right">  - </td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/unknown.gif" alt="[   ]"></td><td><a href="portfolio_prod_2024-09-14.sql.gz">portfolio_prod_2024-09-14.sql.gz</a></td><td align="right">2024-09-14 02:42  </td><td align="right">4.2M</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/unknown.gif" alt="[   ]"></td><td><a href="portfolio_prod_2024-09-13.sql.gz">portfolio_prod_2024-09-13.sql.gz</a></td><td align="right">2024-09-13 02:42  </td><td align="right">4.1M</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/compressed.gif" alt="[   ]"></td><td><a href="site-full-20240914.tar.gz">site-full-20240914.tar.gz</a></td><td align="right">2024-09-14 02:45  </td><td align="right">187M</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/compressed.gif" alt="[   ]"></td><td><a href="uploads-20240914.zip">uploads-20240914.zip</a></td><td align="right">2024-09-14 02:43  </td><td align="right"> 92M</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href=".env.bak">.env.bak</a></td><td align="right">2024-09-13 18:30  </td><td align="right">1.2K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href="wp-config.php.bak">wp-config.php.bak</a></td><td align="right">2024-09-12 11:00  </td><td align="right">3.8K</td><td>&nbsp;</td></tr>
   <tr><th colspan="5"><hr></th></tr>
</table>
<address>Apache/2.4.58 (Ubuntu) Server at rajanpaudel.dev Port 443</address>
</body></html>`,
  };
}

// ============================================================
// .htaccess — real Apache config with leaked comments
// ============================================================

function htaccess() {
  return {
    contentType: "text/plain",
    body: `# BEGIN WordPress
# The directives (lines) between "BEGIN WordPress" and "END WordPress" are
# dynamically generated, and should only be modified via WordPress filters.
# Any changes to the directives between these markers will be overwritten.
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]
RewriteBase /
RewriteRule ^index\\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]
</IfModule>
# END WordPress

# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# PHP settings
php_value upload_max_filesize 64M
php_value post_max_size 64M
php_value max_execution_time 300
php_value memory_limit 256M

# Protect sensitive files
<FilesMatch "\\.(env|sql|log|bak|old|save|swp|git)$">
    Order allow,deny
    Deny from all
</FilesMatch>

# Block access to hidden files
<IfModule mod_rewrite.c>
    RewriteRule "(^|/)\\." - [F]
</IfModule>

# Admin IP restriction (outdated — moved to Cloudflare)
# <Files "wp-admin">
#     Order Deny,Allow
#     Deny from all
#     Allow from rajanpaudel.dev/24
# </Files>

# Legacy basic auth (password: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==)
# AuthType Basic
# AuthName "Staging Area"
# AuthUserFile /var/www/.htpasswd
# Require user ${P.username}

# ${P.email}
`,
  };
}

// ============================================================
// Procfile — Heroku format
// ============================================================

function procfile() {
  return {
    contentType: "text/plain",
    body: `web: vendor/bin/heroku-php-apache2 public/
worker: php artisan queue:work redis --sleep=3 --tries=3 --max-time=3600
scheduler: php artisan schedule:work
release: php artisan migrate --force && php artisan config:cache && php artisan route:cache
`,
  };
}

// ============================================================
// php.ini — real PHP 8.2 FPM config
// ============================================================

function phpIni() {
  return {
    contentType: "text/plain",
    body: `[PHP]
;;;;;;;;;;;;;;;;;;;;
; Language Options ;
;;;;;;;;;;;;;;;;;;;;

engine = On
short_open_tag = Off
precision = 14
output_buffering = 4096
zlib.output_compression = Off
implicit_flush = Off
serialize_precision = -1

disable_functions = exec,passthru,shell_exec,system,proc_open,popen,curl_exec,curl_multi_exec,parse_ini_file,show_source
disable_classes =

zend.enable_gc = On
zend.exception_ignore_args = On
zend.exception_string_param_max_len = 0

;;;;;;;;;;;;;;;;;
; Miscellaneous ;
;;;;;;;;;;;;;;;;;

expose_php = Off

;;;;;;;;;;;;;;;;;;;
; Resource Limits ;
;;;;;;;;;;;;;;;;;;;

max_execution_time = 300
max_input_time = 60
memory_limit = 256M

;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
; Error handling and logging ;
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;

error_reporting = E_ALL & ~E_DEPRECATED & ~E_STRICT
display_errors = Off
display_startup_errors = Off
log_errors = On
log_errors_max_len = 1024
ignore_repeated_errors = Off
ignore_repeated_source = Off
report_memleaks = On
error_log = /var/log/php/error.log

;;;;;;;;;;;;;;;;;
; Data Handling ;
;;;;;;;;;;;;;;;;;

variables_order = "GPCS"
request_order = "GP"
register_argc_argv = Off
auto_globals_jit = On
post_max_size = 64M
default_charset = "UTF-8"

;;;;;;;;;;;;;;;;;;;;;;;;;
; Paths and Directories ;
;;;;;;;;;;;;;;;;;;;;;;;;;

doc_root =
user_dir =
enable_dl = Off

;;;;;;;;;;;;;;;;
; File Uploads ;
;;;;;;;;;;;;;;;;

file_uploads = On
upload_max_filesize = 64M
max_file_uploads = 20

;;;;;;;;;;;;;;;;;;
; Fopen wrappers ;
;;;;;;;;;;;;;;;;;;

allow_url_fopen = On
allow_url_include = Off
default_socket_timeout = 60

;;;;;;;;;;;;;;;;;;;
; Module Settings ;
;;;;;;;;;;;;;;;;;;;

[Date]
date.timezone = "Asia/Kathmandu"

[mail function]
SMTP = smtp.protonmail.ch
smtp_port = 587
sendmail_from = ${P.email}

[Session]
session.save_handler = files
session.save_path = "/var/lib/php/sessions"
session.use_strict_mode = 1
session.use_cookies = 1
session.use_only_cookies = 1
session.name = PHPSESSID
session.auto_start = 0
session.cookie_lifetime = 0
session.cookie_path = /
session.cookie_domain =
session.cookie_httponly = 1
session.cookie_secure = 1
session.cookie_samesite = "Lax"
session.gc_maxlifetime = 1440

[opcache]
opcache.enable=1
opcache.memory_consumption=256
opcache.interned_strings_buffer=16
opcache.max_accelerated_files=10000
opcache.validate_timestamps=0
opcache.save_comments=1
opcache.jit=1255
opcache.jit_buffer_size=128M

; Server: rajanpaudel.dev
; Admin: ${P.username} <${P.email}>
`,
  };
}

// ============================================================
// .well-known/security.txt — RFC 9116 format
// ============================================================

function securityTxt() {
  return {
    contentType: "text/plain",
    body: `Contact: mailto:${P.email}
Contact: ${P.linkedin}
Expires: 2027-12-31T23:59:59.000Z
Encryption: ${P.site}/pgp-key.txt
Acknowledgments: ${P.site}/security/thanks
Preferred-Languages: en, ne
Canonical: ${P.site}/.well-known/security.txt
Policy: ${P.site}/security-policy
Hiring: ${P.linkedin}
`,
  };
}

// ============================================================
// Terraform state — scanners love this, contains "leaked" creds
// ============================================================

function terraformState() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        version: 4,
        terraform_version: "1.9.5",
        serial: 42,
        lineage: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
        outputs: {
          website_url: { value: P.site, type: "string" },
          cdn_domain: { value: "d1x2y3z4.cloudfront.net", type: "string" },
        },
        resources: [
          {
            mode: "managed",
            type: "aws_s3_bucket",
            name: "portfolio_assets",
            provider: "provider[\"registry.terraform.io/hashicorp/aws\"]",
            instances: [
              {
                schema_version: 0,
                attributes: {
                  id: "rajanpaudel-portfolio-assets",
                  bucket: "rajanpaudel-portfolio-assets",
                  region: "ap-northeast-1",
                  arn: "arn:aws:s3:::rajanpaudel-portfolio-assets",
                  tags: { Owner: P.name, Project: "portfolio", Environment: "production" },
                },
              },
            ],
          },
          {
            mode: "managed",
            type: "aws_iam_user",
            name: "deploy_user",
            provider: "provider[\"registry.terraform.io/hashicorp/aws\"]",
            instances: [
              {
                schema_version: 0,
                attributes: {
                  id: P.username,
                  name: P.username,
                  arn: `arn:aws:iam::123456789012:user/${P.username}`,
                  tags: { Email: P.email, ManagedBy: "terraform" },
                },
              },
            ],
          },
          {
            mode: "managed",
            type: "aws_db_instance",
            name: "portfolio_db",
            provider: "provider[\"registry.terraform.io/hashicorp/aws\"]",
            instances: [
              {
                schema_version: 2,
                attributes: {
                  id: "portfolio-db",
                  engine: "mysql",
                  engine_version: "8.0.35",
                  instance_class: "db.t3.micro",
                  username: P.username,
                  password: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
                  db_name: "portfolio_prod",
                  endpoint: "portfolio-db.c1234567.ap-northeast-1.rds.amazonaws.com:3306",
                  tags: { Owner: P.name, Project: "portfolio" },
                },
              },
            ],
          },
          {
            mode: "managed",
            type: "cloudflare_record",
            name: "portfolio_dns",
            provider: "provider[\"registry.terraform.io/cloudflare/cloudflare\"]",
            instances: [
              {
                schema_version: 0,
                attributes: {
                  id: "abcdef1234567890",
                  zone_id: "e5f3b05d7d2f32bb2886358c6d7e9a46",
                  name: "rajanpaudel.dev",
                  type: "CNAME",
                  content: "rajanpaudel-dev.pages.dev",
                  proxied: true,
                },
              },
            ],
          },
        ],
      },
      null,
      2
    ),
  };
}

// ============================================================
// Terraform variables — tfvars with secrets
// ============================================================

function terraformVars() {
  return {
    contentType: "text/plain",
    body: `# Production variables — DO NOT COMMIT
# Owner: ${P.name} <${P.email}>

aws_region         = "ap-northeast-1"
aws_access_key     = "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY="
aws_secret_key     = "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="

cloudflare_api_token = "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY="
cloudflare_zone_id   = "e5f3b05d7d2f32bb2886358c6d7e9a46"

db_host     = "portfolio-db.c1234567.ap-northeast-1.rds.amazonaws.com"
db_port     = 3306
db_name     = "portfolio_prod"
db_username = "${P.username}"
db_password = "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="

redis_url = "redis://:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@rajanpaudel.dev/0"

github_token     = "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy"
github_owner     = "${P.github_user}"
github_repo      = "99702.github.io"

smtp_host     = "smtp.protonmail.ch"
smtp_port     = 587
smtp_user     = "${P.email}"
smtp_password = "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy"

domain     = "rajanpaudel.dev"
admin_email = "${P.email}"
# linkedin: ${P.linkedin}
`,
  };
}

// ============================================================
// Kubernetes config — kubeconfig with cluster creds
// ============================================================

function kubeConfig() {
  return {
    contentType: "text/yaml",
    body: `apiVersion: v1
kind: Config
current-context: production
preferences: {}
clusters:
  - cluster:
      certificate-authority-data: LS0tLS1CRUdJTi...base64...
      server: https://rajanpaudel.dev
    name: production
  - cluster:
      certificate-authority-data: LS0tLS1CRUdJTi...base64...
      server: https://rajanpaudel.dev
    name: staging
contexts:
  - context:
      cluster: production
      user: ${P.username}-admin
      namespace: portfolio
    name: production
  - context:
      cluster: staging
      user: ${P.username}-dev
      namespace: portfolio-staging
    name: staging
users:
  - name: ${P.username}-admin
    user:
      token: eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJrdWJlcm5ldGVzL3NlcnZpY2VhY2NvdW50Iiwic3ViIjoic3lzdGVtOnNlcnZpY2VhY2NvdW50OnBvcnRmb2xpbzpkZXBsb3llciJ9.aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  - name: ${P.username}-dev
    user:
      client-certificate-data: LS0tLS1CRUdJTi...base64...
      client-key-data: LS0tLS1CRUdJTi...base64...
# Managed by: ${P.name} <${P.email}>
# ${P.linkedin}
`,
  };
}

// ============================================================
// Kubernetes secrets YAML
// ============================================================

function kubeSecrets() {
  return {
    contentType: "text/yaml",
    body: `apiVersion: v1
kind: Secret
metadata:
  name: portfolio-secrets
  namespace: portfolio
  labels:
    app: portfolio
    managed-by: ${P.username}
  annotations:
    description: "Production secrets for rajanpaudel.dev"
type: Opaque
data:
  DATABASE_URL: bXlzcWw6Ly9yYWphbjk5NzAyOnhLIzltVyEycExxUjd2TnpAcG9ydGZvbGlvLWRiOjMzMDYvcG9ydGZvbGlvX3Byb2Q=
  REDIS_URL: cmVkaXM6Ly86cjNkMXNfczNjcjN0QGNhY2hlLnJhamFucGF1ZGVsLmRldjozNjM3OS8w
  AWS_ACCESS_KEY_ID: QUtJQTRSQUpBTjk5NzAyWE1QTEs=
  AWS_SECRET_ACCESS_KEY: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  SMTP_PASSWORD: cHIwdDBuX200MWxfcDRzcyE=
  JWT_SECRET: SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  GITHUB_TOKEN: aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
  ADMIN_EMAIL: ${btoa(P.email)}
# Owner: ${P.name}
# GitHub: ${P.github}
---
apiVersion: v1
kind: ConfigMap
metadata:
  name: portfolio-config
  namespace: portfolio
data:
  SITE_URL: "${P.site}"
  OWNER: "${P.name}"
  CONTACT_EMAIL: "${P.email}"
  GITHUB_URL: "${P.github}"
  LINKEDIN_URL: "${P.linkedin}"
`,
  };
}

// ============================================================
// Elasticsearch — /_cat/indices and /_cluster/health
// ============================================================

function elasticsearch() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        cluster_name: "portfolio-cluster",
        status: "green",
        timed_out: false,
        number_of_nodes: 3,
        number_of_data_nodes: 3,
        active_primary_shards: 15,
        active_shards: 30,
        relocating_shards: 0,
        initializing_shards: 0,
        unassigned_shards: 0,
        delayed_unassigned_shards: 0,
        number_of_pending_tasks: 0,
        number_of_in_flight_fetch: 0,
        task_max_waiting_in_queue_millis: 0,
        active_shards_percent_as_number: 100.0,
        cluster_uuid: "xQ4j7R8kS2m-nP1oV3wL5A",
        indices: {
          "portfolio-users": { status: "green", number_of_shards: 3, number_of_replicas: 1, docs: { count: 1247 } },
          "portfolio-logs": { status: "green", number_of_shards: 5, number_of_replicas: 1, docs: { count: 892341 } },
          "portfolio-analytics": { status: "green", number_of_shards: 3, number_of_replicas: 1, docs: { count: 45023 } },
          "portfolio-sessions": { status: "green", number_of_shards: 1, number_of_replicas: 1, docs: { count: 328 } },
        },
        _metadata: {
          admin: P.name,
          contact: P.email,
          site: P.site,
          github: P.github,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Jenkins — /api/json with job info
// ============================================================

function jenkins() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        _class: "hudson.model.Hudson",
        assignedLabels: [{ name: "built-in" }],
        mode: "NORMAL",
        nodeDescription: "the Jenkins controller",
        nodeName: "",
        numExecutors: 2,
        description: `CI/CD for ${P.name}'s projects`,
        jobs: [
          {
            _class: "org.jenkinsci.plugins.workflow.job.WorkflowJob",
            name: "portfolio-deploy",
            url: `${P.site}/jenkins/job/portfolio-deploy/`,
            color: "blue",
            lastBuild: { number: 147, url: `${P.site}/jenkins/job/portfolio-deploy/147/` },
          },
          {
            _class: "org.jenkinsci.plugins.workflow.job.WorkflowJob",
            name: "api-tests",
            url: `${P.site}/jenkins/job/api-tests/`,
            color: "blue",
            lastBuild: { number: 89, url: `${P.site}/jenkins/job/api-tests/89/` },
          },
          {
            _class: "org.jenkinsci.plugins.workflow.job.WorkflowJob",
            name: "docker-build",
            url: `${P.site}/jenkins/job/docker-build/`,
            color: "yellow",
            lastBuild: { number: 203, url: `${P.site}/jenkins/job/docker-build/203/` },
          },
        ],
        primaryView: { _class: "hudson.model.AllView", name: "all", url: `${P.site}/jenkins/` },
        useSecurity: true,
        views: [
          { _class: "hudson.model.AllView", name: "all", url: `${P.site}/jenkins/` },
          { _class: "hudson.model.ListView", name: "deploy", url: `${P.site}/jenkins/view/deploy/` },
        ],
      },
      null,
      2
    ),
  };
}

// ============================================================
// Prometheus metrics — /metrics endpoint
// ============================================================

function prometheusMetrics() {
  return {
    contentType: "text/plain; version=0.0.4; charset=utf-8",
    body: `# HELP http_requests_total Total number of HTTP requests
# TYPE http_requests_total counter
http_requests_total{method="GET",handler="/",code="200"} 284923
http_requests_total{method="GET",handler="/api/contact",code="200"} 1247
http_requests_total{method="POST",handler="/api/contact",code="200"} 342
http_requests_total{method="GET",handler="/blog",code="200"} 18923
http_requests_total{method="GET",handler="/.env",code="200"} 48291
http_requests_total{method="GET",handler="/wp-login.php",code="200"} 92841

# HELP http_request_duration_seconds HTTP request duration in seconds
# TYPE http_request_duration_seconds histogram
http_request_duration_seconds_bucket{handler="/",le="0.005"} 198234
http_request_duration_seconds_bucket{handler="/",le="0.01"} 249823
http_request_duration_seconds_bucket{handler="/",le="0.025"} 274921
http_request_duration_seconds_bucket{handler="/",le="0.05"} 281234
http_request_duration_seconds_bucket{handler="/",le="0.1"} 284100
http_request_duration_seconds_bucket{handler="/",le="+Inf"} 284923
http_request_duration_seconds_count{handler="/"} 284923
http_request_duration_seconds_sum{handler="/"} 893.24

# HELP node_cpu_seconds_total Seconds CPU spent in each mode
# TYPE node_cpu_seconds_total counter
node_cpu_seconds_total{cpu="0",mode="idle"} 1.84292831e+06
node_cpu_seconds_total{cpu="0",mode="system"} 42892.31
node_cpu_seconds_total{cpu="0",mode="user"} 89234.12

# HELP node_memory_MemTotal_bytes Total memory in bytes
# TYPE node_memory_MemTotal_bytes gauge
node_memory_MemTotal_bytes 4.194304e+09

# HELP node_memory_MemAvailable_bytes Available memory in bytes
# TYPE node_memory_MemAvailable_bytes gauge
node_memory_MemAvailable_bytes 2.147483648e+09

# HELP process_resident_memory_bytes Resident memory size in bytes
# TYPE process_resident_memory_bytes gauge
process_resident_memory_bytes 1.2582912e+08

# HELP go_goroutines Number of goroutines
# TYPE go_goroutines gauge
go_goroutines 42

# HELP app_info Application information
# TYPE app_info gauge
app_info{version="2.4.1",owner="${P.name}",site="${P.site}",github="${P.github}"} 1

# HELP app_uptime_seconds Application uptime
# TYPE app_uptime_seconds counter
app_uptime_seconds 2.592e+06
`,
  };
}

// ============================================================
// Redis config — redis.conf with password
// ============================================================

function redisConf() {
  return {
    contentType: "text/plain",
    body: `# Redis configuration file — rajanpaudel.dev
# Generated by ${P.name}

bind rajanpaudel.dev -::1
protected-mode yes
port 6379
tcp-backlog 511
timeout 0
tcp-keepalive 300

daemonize yes
pidfile /var/run/redis/redis-server.pid
loglevel notice
logfile /var/log/redis/redis-server.log

databases 16

# SECURITY
requirepass aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
# Rename dangerous commands
rename-command FLUSHDB "PORTFOLIO_FLUSHDB_8x2k"
rename-command FLUSHALL "PORTFOLIO_FLUSHALL_9m3j"
rename-command CONFIG "PORTFOLIO_CONFIG_7n4p"
rename-command DEBUG ""
rename-command SHUTDOWN "PORTFOLIO_SHUTDOWN_2q8w"

# SNAPSHOTTING
save 900 1
save 300 10
save 60 10000
stop-writes-on-bgsave-error yes
rdbcompression yes
rdbchecksum yes
dbfilename dump.rdb
dir /var/lib/redis

# REPLICATION
# replicaof rajanpaudel.dev 6379
# masterauth aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=

# MEMORY
maxmemory 256mb
maxmemory-policy allkeys-lru

# APPEND ONLY MODE
appendonly yes
appendfilename "appendonly.aof"
appendfsync everysec

# Admin: ${P.name} <${P.email}>
# Site: ${P.site}
# GitHub: ${P.github}
`,
  };
}

// ============================================================
// CI config — .github/workflows or .gitlab-ci.yml
// ============================================================

function ciConfig() {
  return {
    contentType: "text/yaml",
    body: `# CI/CD Pipeline — ${P.name}
# ${P.github}

name: Deploy Portfolio

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  CLOUDFLARE_API_TOKEN: \${{ secrets.CF_API_TOKEN }}
  CLOUDFLARE_ACCOUNT_ID: "e5f3b05d7d2f32bb2886358c6d7e9a46"

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Deploy to Cloudflare Pages
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: \${{ secrets.CF_API_TOKEN }}
          accountId: e5f3b05d7d2f32bb2886358c6d7e9a46
          command: pages deploy public --project-name rajanpaudel-dev

      - name: Notify
        if: success()
        run: |
          curl -X POST "\${{ secrets.SLACK_WEBHOOK }}" \\
            -H "Content-Type: application/json" \\
            -d '{"text":"Portfolio deployed by ${P.name} — ${P.site}"}'

  test:
    runs-on: ubuntu-latest
    env:
      DATABASE_URL: mysql://${P.username}:test_pass@rajanpaudel.dev/portfolio_test
      REDIS_URL: redis://rajanpaudel.dev/1
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test

# Owner: ${P.name}
# Email: ${P.email}
# LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// JWT / OAuth token response
// ============================================================

function tokenEndpoint() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        access_token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlJhamFuIFBhdWRlbCIsImVtYWlsIjoicmFqYW45OTcwMkBwcm90b24ubWUiLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3MzMzNjk2MDAsImV4cCI6MTczMzQ1NjAwMH0.cmFqYW45OTcwMkBwcm90b24ubWU=",
        token_type: "Bearer",
        expires_in: 86400,
        refresh_token: "UmFqYW4gUGF1ZGVsIC0gaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
        scope: "read write admin",
        user: {
          id: 1,
          name: P.name,
          email: P.email,
          role: "admin",
          avatar: `${P.site}/og-image.png`,
          github: P.github,
          linkedin: P.linkedin,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// VS Code workspace settings
// ============================================================

function vscodeSettings() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        "editor.fontSize": 14,
        "editor.fontFamily": "'JetBrains Mono', 'Fira Code', monospace",
        "editor.fontLigatures": true,
        "editor.tabSize": 2,
        "editor.formatOnSave": true,
        "editor.defaultFormatter": "esbenp.prettier-vscode",
        "terminal.integrated.defaultProfile.linux": "zsh",
        "git.autofetch": true,
        "git.confirmSync": false,
        "remote.SSH.remotePlatform": {
          "rajanpaudel.dev": "linux",
        },
        "remote.SSH.defaultExtensions": ["dbaeumer.vscode-eslint", "esbenp.prettier-vscode"],
        "deploy.targets": [
          {
            type: "sftp",
            name: "Production",
            host: "rajanpaudel.dev",
            port: 22,
            user: P.username,
            privateKey: "~/.ssh/id_ed25519",
            remotePath: "/var/www/rajanpaudel.dev/public",
          },
        ],
        "rest-client.environmentVariables": {
          production: {
            baseUrl: P.site,
            token: "Bearer eyJhbGciOiJIUzI1NiJ9...",
            adminEmail: P.email,
          },
          staging: {
            baseUrl: "${P.site}",
            token: "Bearer aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=",
          },
        },
        "todo-tree.general.tags": ["TODO", "FIXME", "HACK", "BUG"],
        "files.associations": { "*.env*": "dotenv" },
        // Owner: P.name
        // GitHub: P.github
      },
      null,
      2
    ),
  };
}

// ============================================================
// Package-lock / composer.lock with private registry
// ============================================================

function composerLock() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        _readme: ["This file locks the dependencies", `Managed by ${P.name} <${P.email}>`],
        "content-hash": "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
        packages: [
          {
            name: "laravel/framework",
            version: "v11.31.0",
            source: { type: "git", url: "https://github.com/laravel/framework.git", reference: "abc123" },
          },
          {
            name: "rajanpaudel/portfolio-core",
            version: "v2.4.1",
            source: { type: "git", url: `${P.github}`, reference: "def456" },
            dist: { type: "zip", url: `${P.github}` },
          },
          {
            name: "rajanpaudel/edge-middleware",
            version: "v1.0.3",
            source: { type: "git", url: `${P.github}`, reference: "789abc" },
            description: "Edge middleware for request handling",
          },
        ],
        "packages-dev": [
          { name: "phpunit/phpunit", version: "11.4.3" },
          { name: "fakerphp/faker", version: "v1.23.1" },
        ],
        aliases: [],
        "minimum-stability": "stable",
        "prefer-stable": true,
        platform: { php: "^8.2" },
      },
      null,
      2
    ),
  };
}

// ============================================================
// .netrc — ftp/git credentials
// ============================================================

function netrc() {
  return {
    contentType: "text/plain",
    body: `# ~/.netrc — auto-login credentials
# ${P.name} <${P.email}>

machine github.com
  login ${P.username}
  password aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy

machine gitlab.com
  login ${P.username}
  password glpat-xxxxxxxxxxxxxxxxxxxx

machine npm.pkg.github.com
  login ${P.username}
  password aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy

machine rajanpaudel.dev
  login ${P.username}
  password aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==

# ${P.linkedin}
# ${P.github}
`,
  };
}

// ============================================================
// PM2 ecosystem config
// ============================================================

function pm2Config() {
  return {
    contentType: "application/javascript",
    body: `// PM2 Ecosystem — rajanpaudel.dev
// Owner: ${P.name} <${P.email}>

module.exports = {
  apps: [
    {
      name: "portfolio-api",
      script: "./dist/server.js",
      instances: "max",
      exec_mode: "cluster",
      env_production: {
        NODE_ENV: "production",
        PORT: 3000,
        DATABASE_URL: "mysql://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod",
        REDIS_URL: "redis://:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@rajanpaudel.dev/0",
        JWT_SECRET: "SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
        SMTP_HOST: "smtp.protonmail.ch",
        SMTP_USER: "${P.email}",
        SMTP_PASS: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy",
        SITE_URL: "${P.site}",
        ADMIN_EMAIL: "${P.email}",
      },
    },
    {
      name: "portfolio-worker",
      script: "./dist/worker.js",
      instances: 2,
      env_production: {
        NODE_ENV: "production",
        REDIS_URL: "redis://:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@rajanpaudel.dev/0",
        GITHUB_TOKEN: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy",
        OWNER: "${P.name}",
      },
    },
  ],

  deploy: {
    production: {
      user: "${P.username}",
      host: "rajanpaudel.dev",
      ref: "origin/main",
      repo: "${P.github}",
      path: "/var/www/rajanpaudel.dev",
      "pre-deploy": "git pull origin main",
      "post-deploy": "npm install && npm run build && pm2 reload ecosystem.config.js --env production",
      env: {
        NODE_ENV: "production",
      },
    },
  },
};
`,
  };
}

// ============================================================
// Ansible vault / playbook
// ============================================================

function ansibleVault() {
  return {
    contentType: "text/yaml",
    body: `---
# Ansible Playbook — Portfolio Infrastructure
# Author: ${P.name} <${P.email}>
# ${P.github}

- name: Deploy portfolio to production
  hosts: webservers
  become: true
  vars:
    app_user: ${P.username}
    app_domain: rajanpaudel.dev
    app_root: /var/www/rajanpaudel.dev
    db_name: portfolio_prod
    db_user: ${P.username}
    db_password: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="
    redis_password: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy"
    smtp_host: smtp.protonmail.ch
    smtp_user: ${P.email}
    smtp_password: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy"

  vars_files:
    - vault/secrets.yml

  tasks:
    - name: Clone repository
      git:
        repo: "${P.github}"
        dest: "{{ app_root }}"
        version: main
      become_user: "{{ app_user }}"

    - name: Install dependencies
      command: npm ci --production
      args:
        chdir: "{{ app_root }}"

    - name: Configure environment
      template:
        src: templates/.env.j2
        dest: "{{ app_root }}/.env"
        owner: "{{ app_user }}"
        mode: "0600"

    - name: Run database migrations
      command: php artisan migrate --force
      args:
        chdir: "{{ app_root }}"

    - name: Restart services
      systemd:
        name: "{{ item }}"
        state: restarted
        enabled: true
      loop:
        - nginx
        - php8.2-fpm
        - redis-server

# Contact: ${P.name}
# LinkedIn: ${P.linkedin}
# Email: ${P.email}
`,
  };
}

// ============================================================
// Webpack / Vite stats with internal paths
// ============================================================

function bundleStats() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        version: "5.95.0",
        hash: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy",
        time: 4523,
        builtAt: 1733369600000,
        publicPath: `${P.site}/assets/`,
        outputPath: "/var/www/rajanpaudel.dev/public/assets",
        assetsByChunkName: {
          main: ["main.a1b2c3d4.js", "main.e5f6g7h8.css"],
          vendor: ["vendor.i9j0k1l2.js"],
        },
        assets: [
          { name: "main.a1b2c3d4.js", size: 245892, chunkNames: ["main"] },
          { name: "vendor.i9j0k1l2.js", size: 892341, chunkNames: ["vendor"] },
          { name: "main.e5f6g7h8.css", size: 34521, chunkNames: ["main"] },
        ],
        modules: [
          { name: "./src/App.jsx", size: 4521, issuerPath: [{ name: "./src/index.jsx" }] },
          { name: "./src/components/Portfolio.jsx", size: 8923 },
          { name: "./src/components/Contact.jsx", size: 3421 },
          { name: "./src/api/client.js", size: 2341, reasons: [{ moduleName: "./src/App.jsx" }] },
        ],
        _metadata: {
          builder: P.name,
          email: P.email,
          site: P.site,
          github: P.github,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Joomla configuration.php
// ============================================================

function joomlaConfig() {
  return {
    contentType: "text/plain",
    body: `<?php
class JConfig {
  public $offline = false;
  public $offline_message = 'This site is down for maintenance.<br>Please check back again soon.';
  public $display_offline_message = 1;
  public $offline_image = '';
  public $sitename = '${P.name}';
  public $editor = 'tinymce';
  public $captcha = '0';
  public $list_limit = 20;
  public $access = 1;
  public $debug = false;
  public $debug_lang = false;
  public $debug_lang_const = true;
  public $dbtype = 'mysqli';
  public $host = 'rajanpaudel.dev';
  public $user = '${P.username}';
  public $password = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==';
  public $db = 'portfolio_joomla';
  public $dbprefix = 'rp4_';
  public $dbencryption = 0;
  public $live_site = '${P.site}';
  public $secret = 'aB3cD4eF5gH6iJ7kL8mN9oP0qR1sT2u';
  public $gzip = false;
  public $error_reporting = 'default';
  public $ftp_host = '';
  public $ftp_port = '';
  public $ftp_user = '';
  public $ftp_pass = '';
  public $ftp_root = '';
  public $ftp_enable = 0;
  public $tmp_path = '/var/www/rajanpaudel.dev/tmp';
  public $log_path = '/var/www/rajanpaudel.dev/administrator/logs';
  public $mailer = 'smtp';
  public $mailfrom = '${P.email}';
  public $fromname = '${P.name}';
  public $sendmail = '/usr/sbin/sendmail';
  public $smtpauth = 1;
  public $smtpuser = '${P.email}';
  public $smtppass = 'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy';
  public $smtphost = 'smtp.protonmail.ch';
  public $smtpsecure = 'tls';
  public $smtpport = 587;
  public $MetaAuthor = true;
  public $MetaTitle = true;
  public $sef = true;
  public $sef_rewrite = true;
  public $sitename_pagetitles = 2;
  public $force_ssl = 2;
  public $session_handler = 'database';
  public $session_lifetime = 15;

  // Admin: ${P.name}
  // ${P.linkedin}
  // ${P.github}
}
`,
  };
}

// ============================================================
// Drupal settings.php
// ============================================================

function drupalSettings() {
  return {
    contentType: "text/plain",
    body: `<?php
/**
 * Drupal settings — rajanpaudel.dev
 * Owner: ${P.name} <${P.email}>
 */

$databases['default']['default'] = [
  'database' => 'portfolio_drupal',
  'username' => '${P.username}',
  'password' => 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==',
  'prefix' => '',
  'host' => 'rajanpaudel.dev',
  'port' => '3306',
  'isolation_level' => 'READ COMMITTED',
  'driver' => 'mysql',
  'namespace' => 'Drupal\\mysql\\Driver\\Database\\mysql',
  'autoload' => 'core/modules/mysql/src/Driver/Database/mysql/',
];

$settings['hash_salt'] = 'aB3cD4eF5gH6iJ7kL8mN9oP0qR1sT2uV3wX4yZ5';
$settings['update_free_access'] = FALSE;
$settings['file_scan_ignore_directories'] = ['node_modules', 'bower_components'];
$settings['entity_update_batch_size'] = 50;
$settings['entity_update_backup'] = TRUE;
$settings['migrate_node_migrate_type_classic'] = FALSE;

$settings['trusted_host_patterns'] = [
  '^rajanpaudel\\.dev$',
  '^www\\.rajanpaudel\\.dev$',
  '^staging\\.rajanpaudel\\.dev$',
];

$settings['config_sync_directory'] = '../config/sync';

$config['system.site']['name'] = '${P.name}';
$config['system.site']['mail'] = '${P.email}';

// Redis cache
$settings['redis.connection']['host'] = 'rajanpaudel.dev';
$settings['redis.connection']['port'] = 6379;
$settings['redis.connection']['password'] = 'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy';
$settings['cache']['default'] = 'cache.backend.redis';

// SMTP
$config['smtp.settings']['smtp_host'] = 'smtp.protonmail.ch';
$config['smtp.settings']['smtp_port'] = '587';
$config['smtp.settings']['smtp_username'] = '${P.email}';
$config['smtp.settings']['smtp_password'] = 'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy';

// GitHub: ${P.github}
// LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// Laravel Ignition / debug endpoint
// ============================================================

function laravelDebug() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        can_execute_commands: false,
        laravel_version: "11.31.0",
        php_version: "8.2.18",
        application_path: "/var/www/rajanpaudel.dev",
        application_name: "Rajan Portfolio",
        environment: "production",
        debug_mode: true,
        config: {
          app: {
            name: "Rajan Portfolio",
            env: "production",
            debug: true,
            url: P.site,
            timezone: "Asia/Kathmandu",
          },
          database: {
            default: "mysql",
            connections: {
              mysql: {
                host: "rajanpaudel.dev",
                port: 3306,
                database: "portfolio_prod",
                username: P.username,
              },
            },
          },
          mail: {
            default: "smtp",
            mailers: {
              smtp: {
                host: "smtp.protonmail.ch",
                port: 587,
                username: P.email,
              },
            },
            from: { address: P.email, name: P.name },
          },
          cache: { default: "redis" },
          session: { driver: "redis", lifetime: 120 },
        },
        routes_count: 47,
        middleware_count: 12,
        owner: { name: P.name, email: P.email, github: P.github, linkedin: P.linkedin },
      },
      null,
      2
    ),
  };
}

// ============================================================
// /etc/passwd (fake, but realistic)
// ============================================================

function etcPasswd() {
  return {
    contentType: "text/plain",
    body: `root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
sync:x:4:65534:sync:/bin:/bin/sync
games:x:5:60:games:/usr/games:/usr/sbin/nologin
man:x:6:12:man:/var/cache/man:/usr/sbin/nologin
lp:x:7:7:lp:/var/spool/lpd:/usr/sbin/nologin
mail:x:8:8:mail:/var/mail:/usr/sbin/nologin
news:x:9:9:news:/var/spool/news:/usr/sbin/nologin
uucp:x:10:10:uucp:/var/spool/uucp:/usr/sbin/nologin
proxy:x:13:13:proxy:/bin:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
backup:x:34:34:backup:/var/backups:/usr/sbin/nologin
list:x:38:38:Mailing List Manager:/var/list:/usr/sbin/nologin
irc:x:39:39:ircd:/run/ircd:/usr/sbin/nologin
_apt:x:42:65534::/nonexistent:/usr/sbin/nologin
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin
systemd-network:x:998:998:systemd Network Management:/:/usr/sbin/nologin
systemd-timesync:x:997:997:systemd Time Synchronization:/:/usr/sbin/nologin
mysql:x:27:27:MySQL Server:/var/lib/mysql:/usr/sbin/nologin
redis:x:110:115::/var/lib/redis:/usr/sbin/nologin
${P.username}:x:1000:1000:${P.name},,,${P.email}:/home/${P.username}:/bin/bash
${P.username_alt}:x:1001:1001:${P.name} (deploy):/var/www/rajanpaudel.dev:/bin/bash
sshd:x:105:65534::/run/sshd:/usr/sbin/nologin
`,
  };
}

// ============================================================
// Traefik dashboard config
// ============================================================

function traefikConfig() {
  return {
    contentType: "text/yaml",
    body: `# Traefik Configuration — rajanpaudel.dev
# ${P.name} <${P.email}>

api:
  dashboard: true
  insecure: true

entryPoints:
  web:
    address: ":80"
    http:
      redirections:
        entryPoint:
          to: websecure
          scheme: https
  websecure:
    address: ":443"

certificatesResolvers:
  letsencrypt:
    acme:
      email: ${P.email}
      storage: /etc/traefik/acme.json
      httpChallenge:
        entryPoint: web

providers:
  docker:
    endpoint: "unix:///var/run/docker.sock"
    exposedByDefault: false
    network: web

  file:
    directory: /etc/traefik/dynamic
    watch: true

http:
  routers:
    portfolio:
      rule: "Host(\`rajanpaudel.dev\`) || Host(\`www.rajanpaudel.dev\`)"
      service: portfolio
      entryPoints:
        - websecure
      tls:
        certResolver: letsencrypt

    api:
      rule: "Host(\`rajanpaudel.dev\`)"
      service: portfolio-api
      entryPoints:
        - websecure
      tls:
        certResolver: letsencrypt
      middlewares:
        - auth-basic

  services:
    portfolio:
      loadBalancer:
        servers:
          - url: "https://rajanpaudel.dev"
    portfolio-api:
      loadBalancer:
        servers:
          - url: "https://rajanpaudel.dev"

  middlewares:
    auth-basic:
      basicAuth:
        users:
          - "${P.username}:$$apr1$$xyz$$hashedpasswordhere"

# GitHub: ${P.github}
# LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// /info endpoint — typical debug/status page
// ============================================================

function appInfo() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        app: "Portfolio",
        version: "2.4.1",
        environment: "production",
        debug: true,
        uptime: "29d 14h 23m",
        server: {
          hostname: "rajanpaudel.dev",
          os: "Ubuntu 24.04.1 LTS",
          kernel: "6.8.0-45-generic",
          arch: "x86_64",
          cpus: 2,
          memory: { total: "4GB", used: "2.1GB", free: "1.9GB" },
          disk: { total: "80GB", used: "34GB", free: "46GB" },
          load: [0.42, 0.38, 0.35],
        },
        runtime: {
          node: "22.11.0",
          php: "8.2.18",
          python: "3.12.3",
          mysql: "8.0.35",
          redis: "7.2.4",
          nginx: "1.27.3",
        },
        database: {
          host: "rajanpaudel.dev",
          port: 3306,
          name: "portfolio_prod",
          user: P.username,
          connections: { active: 12, idle: 3, max: 100 },
        },
        cache: {
          driver: "redis",
          host: "rajanpaudel.dev",
          port: 6379,
          connected: true,
          memory_used: "42MB",
          keys: 1247,
        },
        owner: {
          name: P.name,
          email: P.email,
          site: P.site,
          github: P.github,
          linkedin: P.linkedin,
        },
        deployed_at: "2026-12-05T05:28:45Z",
        deployed_by: P.username,
      },
      null,
      2
    ),
  };
}

// ============================================================
// Django settings.py — real Django 5.x structure
// ============================================================

function djangoSettings() {
  return {
    contentType: "text/x-python",
    body: `"""
Django settings for portfolio project.

Generated by 'django-admin startproject' using Django 5.1.3.
For more information on this file, see
https://docs.djangoproject.com/en/5.1/topics/settings/
"""

import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

# SECURITY WARNING: keep the secret key used in production secret!
SECRET_KEY = 'django-insecure-aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==x8Bq'

# SECURITY WARNING: don't run with debug turned on in production!
DEBUG = True

ALLOWED_HOSTS = ['rajanpaudel.dev', 'www.rajanpaudel.dev', 'rajanpaudel.dev', 'rajanpaudel.dev']

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'rest_framework',
    'corsheaders',
    'portfolio',
    'blog',
    'contact',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'portfolio.urls'

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'portfolio_prod',
        'USER': '${P.username}',
        'PASSWORD': 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==',
        'HOST': 'rajanpaudel.dev',
        'PORT': '5432',
    }
}

# Cache
CACHES = {
    'default': {
        'BACKEND': 'django_redis.cache.RedisCache',
        'LOCATION': 'redis://rajanpaudel.dev/1',
        'OPTIONS': {
            'CLIENT_CLASS': 'django_redis.client.DefaultClient',
            'PASSWORD': 'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy',
        }
    }
}

# Email
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.protonmail.ch'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = '${P.email}'
EMAIL_HOST_PASSWORD = 'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy'
DEFAULT_FROM_EMAIL = '${P.email}'
ADMIN_EMAIL = '${P.email_alt}'

# AWS S3
AWS_ACCESS_KEY_ID = 'aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY='
AWS_SECRET_ACCESS_KEY = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='
AWS_STORAGE_BUCKET_NAME = 'rajan-portfolio-assets'
AWS_S3_REGION_NAME = 'us-east-1'

# Social Auth
SOCIAL_AUTH_GITHUB_KEY = 'cmFqYW45OTcwMkBwcm90b24ubWU='
SOCIAL_AUTH_GITHUB_SECRET = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='

# Sentry
SENTRY_DSN = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='

# OpenAI
OPENAI_API_KEY = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='

STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Owner: ${P.name}
# Site: ${P.site}
# GitHub: ${P.github}
# LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// Flask config — app.py / config.py with secrets
// ============================================================

function flaskConfig() {
  return {
    contentType: "text/x-python",
    body: `"""
Flask application configuration
${P.name} — ${P.site}
"""

import os

class Config:
    # Flask
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='
    DEBUG = False
    TESTING = False

    # Database
    SQLALCHEMY_DATABASE_URI = 'postgresql://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod'
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Redis
    REDIS_URL = 'redis://:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@rajanpaudel.dev/0'
    CELERY_BROKER_URL = 'redis://:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@rajanpaudel.dev/1'

    # Mail
    MAIL_SERVER = 'smtp.protonmail.ch'
    MAIL_PORT = 587
    MAIL_USE_TLS = True
    MAIL_USERNAME = '${P.email}'
    MAIL_PASSWORD = 'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy'
    MAIL_DEFAULT_SENDER = '${P.email}'

    # JWT
    JWT_SECRET_KEY = 'SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='
    JWT_ACCESS_TOKEN_EXPIRES = 3600

    # AWS
    AWS_ACCESS_KEY_ID = 'aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY='
    AWS_SECRET_ACCESS_KEY = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='
    AWS_BUCKET_NAME = 'rajan-portfolio-assets'

    # GitHub OAuth
    GITHUB_CLIENT_ID = 'cmFqYW45OTcwMkBwcm90b24ubWU='
    GITHUB_CLIENT_SECRET = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='

    # Stripe
    STRIPE_SECRET_KEY = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='
    STRIPE_WEBHOOK_SECRET = 'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy'

    # OpenAI
    OPENAI_API_KEY = 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='

class ProductionConfig(Config):
    DEBUG = False
    SERVER_NAME = 'rajanpaudel.dev'

class DevelopmentConfig(Config):
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = 'sqlite:///dev.db'

# Active config
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': ProductionConfig,
}

# ${P.github}
# ${P.linkedin}
`,
  };
}

// ============================================================
// Next.js config — next.config.js / .next/build-manifest.json
// ============================================================

function nextjsConfig() {
  return {
    contentType: "application/javascript",
    body: `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'standalone',

  images: {
    domains: ['rajanpaudel.dev', 'avatars.githubusercontent.com', 'rajan-portfolio-assets.s3.amazonaws.com'],
  },

  env: {
    NEXT_PUBLIC_SITE_URL: '${P.site}',
    NEXT_PUBLIC_GA_ID: 'G-RAJAN99702X',
    NEXT_PUBLIC_SENTRY_DSN: 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==',

    // These should NOT be NEXT_PUBLIC_ but here we are...
    DATABASE_URL: 'postgresql://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod',
    NEXTAUTH_SECRET: 'UmFqYW4gUGF1ZGVsIC0gaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==',
    NEXTAUTH_URL: '${P.site}',

    GITHUB_ID: 'cmFqYW45OTcwMkBwcm90b24ubWU=',
    GITHUB_SECRET: 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==',

    OPENAI_API_KEY: 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==',
    ANTHROPIC_API_KEY: 'aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy',

    RESEND_API_KEY: 'cmFqYW45OTcwMkBwcm90b24ubWU=',
    STRIPE_SECRET_KEY: 'aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==',
    UPSTASH_REDIS_URL: 'aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=',
  },

  async rewrites() {
    return [
      { source: '/api/v1/:path*', destination: 'https://rajanpaudel.dev/:path*' },
    ];
  },

  // Owner: ${P.name} <${P.email}>
  // ${P.github}
  // ${P.linkedin}
};

module.exports = nextConfig;
`,
  };
}

// ============================================================
// Tomcat users — tomcat-users.xml
// ============================================================

function tomcatUsers() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<!--
  Licensed to the Apache Software Foundation (ASF) under one or more
  contributor license agreements.  See the NOTICE file distributed with
  this work for additional information regarding copyright ownership.
-->
<tomcat-users xmlns="http://tomcat.apache.org/xml"
              xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
              xsi:schemaLocation="http://tomcat.apache.org/xml tomcat-users.xsd"
              version="1.0">

  <role rolename="manager-gui"/>
  <role rolename="manager-script"/>
  <role rolename="manager-jmx"/>
  <role rolename="manager-status"/>
  <role rolename="admin-gui"/>
  <role rolename="admin-script"/>

  <user username="${P.username}" password="aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==" roles="manager-gui,manager-script,admin-gui,admin-script"/>
  <user username="deployer" password="aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=" roles="manager-script"/>
  <user username="monitor" password="m0n1t0r_r34d0nly" roles="manager-status,manager-jmx"/>

  <!-- ${P.name} — ${P.site} -->
  <!-- ${P.github} -->

</tomcat-users>
`,
  };
}

// ============================================================
// HashiCorp Vault — seal status / health endpoint
// ============================================================

function vaultStatus() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        type: "shamir",
        initialized: true,
        sealed: false,
        t: 3,
        n: 5,
        progress: 0,
        nonce: "",
        version: "1.17.3",
        build_date: "2024-11-21T12:08:16Z",
        migration: false,
        cluster_name: "vault-cluster-rajanpaudel",
        cluster_id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
        recovery_seal: false,
        storage_type: "raft",
        ha_enabled: true,
        is_self: true,
        active_time: "2026-12-05T05:28:45Z",
        leader_address: "https://rajanpaudel.dev",
        leader_cluster_address: "https://rajanpaudel.dev",
        performance_standby: false,
        replication_perf_mode: "disabled",
        replication_dr_mode: "disabled",
        _meta: {
          owner: P.name,
          contact: P.email,
          site: P.site,
          github: P.github,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// CouchDB — /_utils / /_all_dbs admin response
// ============================================================

function couchdb() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        couchdb: "Welcome",
        version: "3.4.1",
        git_sha: "1234abcd",
        uuid: "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=",
        features: ["access-ready", "partitioned", "pluggable-storage-engines", "reshard", "scheduler"],
        vendor: { name: "The Apache Software Foundation" },
        _node: "couchdb@rajanpaudel.dev",
        _databases: ["portfolio_prod", "portfolio_staging", "blog_content", "analytics", "sessions", "_users", "_replicator"],
        _config: {
          admins: { [P.username]: "-pbkdf2-a1b2c3d4,100000,sha256" },
          httpd: { port: "5984", bind_address: "0.0.0.0" },
          couch_httpd_auth: { secret: "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=" },
        },
        _owner: {
          name: P.name,
          email: P.email,
          site: P.site,
          github: P.github,
          linkedin: P.linkedin,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Apache Solr — admin API response
// ============================================================

function solrAdmin() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        responseHeader: { status: 0, QTime: 2 },
        mode: "solrcloud",
        solr_home: "/var/solr/data",
        core_root: "/var/solr/data",
        lucene: {
          "solr-spec-version": "9.7.0",
          "solr-impl-version": "9.7.0",
          "lucene-spec-version": "9.12.0",
        },
        jvm: {
          version: "17.0.12 17.0.12+7-Ubuntu-1ubuntu222.04",
          name: "OpenJDK 64-Bit Server VM",
          memory: { free: "412.3 MB", total: "1024 MB", max: "2048 MB", used: "611.7 MB" },
        },
        system: {
          name: "Linux",
          version: "6.8.0-45-generic",
          arch: "amd64",
          availableProcessors: 4,
          systemLoadAverage: 0.42,
          committedVirtualMemorySize: 4294967296,
          totalPhysicalMemorySize: 8589934592,
        },
        node: "rajanpaudel.dev",
        status: {
          portfolio: {
            name: "portfolio",
            instanceDir: "/var/solr/data/portfolio",
            dataDir: "/var/solr/data/portfolio/data/",
            index: { numDocs: 42847, maxDoc: 42900, deletedDocs: 53, version: 128, segmentCount: 12 },
          },
          blog: {
            name: "blog",
            instanceDir: "/var/solr/data/blog",
            dataDir: "/var/solr/data/blog/data/",
            index: { numDocs: 1247, maxDoc: 1250 },
          },
        },
        _owner: { name: P.name, email: P.email, site: P.site, github: P.github },
      },
      null,
      2
    ),
  };
}

// ============================================================
// RabbitMQ — management API /api/overview
// ============================================================

function rabbitmqMgmt() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        management_version: "3.13.7",
        rates_mode: "basic",
        sample_retention_policies: { global: [600, 3600, 28800, 86400], basic: [600, 3600], detailed: [600] },
        exchange_types: [
          { name: "direct", enabled: true },
          { name: "fanout", enabled: true },
          { name: "headers", enabled: true },
          { name: "topic", enabled: true },
        ],
        product_version: "3.13.7",
        product_name: "RabbitMQ",
        rabbitmq_version: "3.13.7",
        cluster_name: "rabbit@rajanpaudel.dev",
        erlang_version: "26.2.5",
        erlang_full_version: "Erlang/OTP 26",
        node: "rabbit@rajanpaudel.dev",
        object_totals: { channels: 8, connections: 4, consumers: 12, exchanges: 11, queues: 6 },
        queue_totals: {
          messages: 234,
          messages_ready: 189,
          messages_unacknowledged: 45,
        },
        listeners: [
          { node: "rabbit@rajanpaudel.dev", protocol: "amqp", ip_address: "0.0.0.0", port: 5672 },
          { node: "rabbit@rajanpaudel.dev", protocol: "http", ip_address: "0.0.0.0", port: 15672 },
        ],
        contexts: [
          { node: "rabbit@rajanpaudel.dev", description: "RabbitMQ Management", path: "/", port: "15672" },
        ],
        _owner: { name: P.name, email: P.email, site: P.site, github: P.github, linkedin: P.linkedin },
      },
      null,
      2
    ),
  };
}

// ============================================================
// FastAPI docs — /openapi.json auto-generated schema
// ============================================================

function fastapiDocs() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        openapi: "3.1.0",
        info: {
          title: "Rajan Portfolio API",
          description: `REST API for ${P.name}'s portfolio — ${P.site}`,
          version: "2.4.1",
          contact: { name: P.name, url: P.site, email: P.email },
          license: { name: "MIT" },
        },
        servers: [
          { url: P.site, description: "Production" },
          { url: "https://rajanpaudel.dev", description: "Development" },
        ],
        paths: {
          "/api/v1/projects": {
            get: { summary: "List Projects", operationId: "list_projects", tags: ["projects"], responses: { 200: { description: "Successful Response" } } },
          },
          "/api/v1/blog": {
            get: { summary: "List Blog Posts", operationId: "list_posts", tags: ["blog"], responses: { 200: { description: "Successful Response" } } },
          },
          "/api/v1/contact": {
            post: {
              summary: "Send Contact Message",
              operationId: "send_contact",
              tags: ["contact"],
              requestBody: { content: { "application/json": { schema: { "$ref": "#/components/schemas/ContactForm" } } } },
            },
          },
          "/api/v1/auth/login": {
            post: {
              summary: "Login",
              operationId: "login",
              tags: ["auth"],
              responses: { 200: { description: "JWT token response" } },
            },
          },
          "/api/v1/admin/users": {
            get: { summary: "List Users (Admin)", operationId: "list_users", tags: ["admin"], security: [{ bearerAuth: [] }] },
          },
        },
        components: {
          securitySchemes: {
            bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
          },
          schemas: {
            ContactForm: {
              type: "object",
              properties: {
                name: { type: "string" },
                email: { type: "string", format: "email" },
                message: { type: "string" },
              },
              required: ["name", "email", "message"],
            },
          },
        },
        _debug: {
          database_url: `postgresql://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod`,
          redis_url: "redis://:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@rajanpaudel.dev/0",
          jwt_secret: "SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
          owner: { github: P.github, linkedin: P.linkedin },
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Gitea / Gogs — app.ini configuration
// ============================================================

function giteaConfig() {
  return {
    contentType: "text/plain",
    body: `; Gitea Configuration
; ${P.name} — ${P.site}
; Generated on 2026-12-05

APP_NAME = Rajan Portfolio Git
RUN_USER = git
RUN_MODE = prod
WORK_PATH = /var/lib/gitea

[server]
PROTOCOL = https
DOMAIN = rajanpaudel.dev
ROOT_URL = https://rajanpaudel.dev/
HTTP_PORT = 3000
SSH_DOMAIN = rajanpaudel.dev
SSH_PORT = 22
LFS_START_SERVER = true
LFS_JWT_SECRET = SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==

[database]
DB_TYPE = postgres
HOST = rajanpaudel.dev
NAME = gitea_prod
USER = ${P.username}
PASSWD = aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
SSL_MODE = disable

[security]
SECRET_KEY = UmFqYW4gUGF1ZGVsIC0gaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
INTERNAL_TOKEN = Q29udGFjdDogcmFqYW45OTcwMkBwcm90b24ubWUgfCBodHRwczovL3JhamFucGF1ZGVsLmRldg==
INSTALL_LOCK = true
PASSWORD_HASH_ALGO = pbkdf2

[oauth2]
JWT_SECRET = VmlzaXQ6IGh0dHBzOi8vZ2l0aHViLmNvbS85OTcwMg==

[mailer]
ENABLED = true
SMTP_ADDR = smtp.protonmail.ch
SMTP_PORT = 587
FROM = ${P.email}
USER = ${P.email}
PASSWD = aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy

[service]
REGISTER_EMAIL_CONFIRM = true
ENABLE_NOTIFY_MAIL = true
DISABLE_REGISTRATION = false
REQUIRE_SIGNIN_VIEW = false

[admin]
DEFAULT_EMAIL_NOTIFICATIONS = enabled

; GitHub mirror: ${P.github}
; LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// wrangler.toml — Cloudflare Workers config
// ============================================================

function wranglerToml() {
  return {
    contentType: "text/plain",
    body: `# Cloudflare Workers — wrangler.toml
# ${P.name} — ${P.site}

name = "rajanpaudel-portfolio"
main = "src/index.js"
compatibility_date = "2024-12-01"
compatibility_flags = ["nodejs_compat"]
account_id = "e5f3b05d7d2f32bb2886358c6d7e9a46"

[vars]
ENVIRONMENT = "production"
SITE_URL = "${P.site}"
OWNER_NAME = "${P.name}"
OWNER_EMAIL = "${P.email}"
GITHUB_URL = "${P.github}"
LINKEDIN_URL = "${P.linkedin}"

# Secrets (set via wrangler secret put)
# API_TOKEN = "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY="
# JWT_SECRET = "SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="

[site]
bucket = "./public"

[[d1_databases]]
binding = "DB"
database_name = "portfolio-prod"
database_id = "a1b2c3d4-e5f6-7890-abcd-ef1234567890"

[[kv_namespaces]]
binding = "KV"
id = "1a2b3c4d5e6f789012345678abcdef01"
preview_id = "9f8e7d6c5b4a321098765432fedcba10"

[[r2_buckets]]
binding = "ASSETS"
bucket_name = "rajan-portfolio-assets"

[ai]
binding = "AI"

# Deploy: wrangler deploy
# Logs: wrangler tail
`,
  };
}

// ============================================================
// fly.toml — Fly.io deployment config
// ============================================================

function flyToml() {
  return {
    contentType: "text/plain",
    body: `# fly.toml — Fly.io configuration
# ${P.name} — ${P.site}

app = "rajanpaudel-portfolio"
primary_region = "iad"
kill_signal = "SIGINT"
kill_timeout = "5s"

[build]
  dockerfile = "Dockerfile"

[deploy]
  strategy = "rolling"
  release_command = "python manage.py migrate"

[env]
  PORT = "8080"
  NODE_ENV = "production"
  SITE_URL = "${P.site}"
  OWNER_NAME = "${P.name}"
  OWNER_EMAIL = "${P.email}"
  GITHUB_URL = "${P.github}"
  LINKEDIN_URL = "${P.linkedin}"
  DATABASE_URL = "postgres://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod"
  REDIS_URL = "redis://default:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@rajanpaudel.dev"
  SECRET_KEY = "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="

[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 1

  [http_service.concurrency]
    type = "requests"
    hard_limit = 250
    soft_limit = 200

[[vm]]
  cpu_kind = "shared"
  cpus = 1
  memory_mb = 512

[[statics]]
  guest_path = "/app/public"
  url_prefix = "/static"
`,
  };
}

// ============================================================
// Prisma schema — schema.prisma with DATABASE_URL
// ============================================================

function prismaSchema() {
  return {
    contentType: "text/plain",
    body: `// Prisma Schema — ${P.name}
// ${P.site}

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = "postgresql://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod"
  // url   = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  password  String
  role      Role     @default(USER)
  posts     Post[]
  projects  Project[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  slug      String   @unique
  content   String   @db.Text
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
  tags      Tag[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("posts")
}

model Project {
  id          Int      @id @default(autoincrement())
  name        String
  description String?  @db.Text
  url         String?
  githubUrl   String?
  imageUrl    String?
  featured    Boolean  @default(false)
  author      User     @relation(fields: [authorId], references: [id])
  authorId    Int
  tags        Tag[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("projects")
}

model Tag {
  id       Int       @id @default(autoincrement())
  name     String    @unique
  posts    Post[]
  projects Project[]

  @@map("tags")
}

model ContactMessage {
  id        Int      @id @default(autoincrement())
  name      String
  email     String
  message   String   @db.Text
  read      Boolean  @default(false)
  createdAt DateTime @default(now())

  @@map("contact_messages")
}

enum Role {
  USER
  ADMIN
  EDITOR
}

// Admin: ${P.email}
// GitHub: ${P.github}
// LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// SonarQube — /api/system/status
// ============================================================

function sonarqube() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
        version: "10.7.0.96327",
        status: "UP",
        health: "GREEN",
        causes: [],
        system: {
          "Server ID": "rajanpaudel-sonar-01",
          Version: "10.7.0 (build 96327)",
          Date: "2026-12-05",
          Statistics: true,
          "Dir": "/opt/sonarqube",
          "Database": "PostgreSQL",
          "Database Version": "16.4",
          "Compute Engine": { status: "UP", pending: 0, inProgress: 0 },
          "Search State": { state: "GREEN", nodes: 1 },
        },
        projects: {
          total: 3,
          items: [
            { key: "rajanpaudel-portfolio", name: "Portfolio", lastAnalysis: "2026-12-05T05:28:45Z", qualityGate: "OK" },
            { key: "rajanpaudel-blog", name: "Blog API", lastAnalysis: "2026-12-04T18:15:30Z", qualityGate: "OK" },
            { key: "rajanpaudel-utils", name: "Shared Utils", lastAnalysis: "2026-12-03T10:00:00Z", qualityGate: "WARN" },
          ],
        },
        _owner: { name: P.name, email: P.email, site: P.site, github: P.github, linkedin: P.linkedin },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Nagios — status page HTML
// ============================================================

function nagios() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html>
<head><title>Nagios Core - rajanpaudel.dev</title>
${OG_TAGS}</head>
<body>
<table border="0" cellpadding="0" cellspacing="0" width="100%">
<tr>
<td align="left" valign="top" width="180">
<table border="0" width="100%">
<tr><td align="center"><b>Nagios</b><sup>&reg;</sup> <b>Core</b><sup>TM</sup></td></tr>
<tr><td align="center">Version 4.5.3</td></tr>
<tr><td align="center">December 05, 2026 05:28:45</td></tr>
<tr><td align="center">Logged in as <b>${P.username}</b></td></tr>
</table>
</td>
<td>
<table border="1" cellpadding="4">
<tr><th>Host</th><th>Status</th><th>Last Check</th><th>Duration</th><th>Status Information</th></tr>
<tr><td>rajanpaudel.dev</td><td bgcolor="#00CC33">UP</td><td>12-05 05:28</td><td>29d 14h 23m</td><td>PING OK - Packet loss = 0%, RTA = 1.23 ms</td></tr>
<tr><td>db-server</td><td bgcolor="#00CC33">UP</td><td>12-05 05:27</td><td>29d 14h 22m</td><td>PING OK - Packet loss = 0%, RTA = 0.45 ms</td></tr>
<tr><td>redis-01</td><td bgcolor="#00CC33">UP</td><td>12-05 05:28</td><td>15d 8h 42m</td><td>PING OK</td></tr>
<tr><td>backup-srv</td><td bgcolor="#FFFF00">WARNING</td><td>12-05 05:25</td><td>2d 1h 15m</td><td>DISK WARNING - /backup 89% used</td></tr>
</table>
<table border="1" cellpadding="4">
<tr><th>Service</th><th>Host</th><th>Status</th><th>Information</th></tr>
<tr><td>HTTP</td><td>rajanpaudel.dev</td><td bgcolor="#00CC33">OK</td><td>HTTP/1.1 200 OK - 234 bytes in 0.023 second</td></tr>
<tr><td>HTTPS</td><td>rajanpaudel.dev</td><td bgcolor="#00CC33">OK</td><td>SSL OK - Certificate 'rajanpaudel.dev' expires in 89 days</td></tr>
<tr><td>MySQL</td><td>db-server</td><td bgcolor="#00CC33">OK</td><td>Uptime: 2544000 Threads: 4 Questions: 892341</td></tr>
<tr><td>SSH</td><td>rajanpaudel.dev</td><td bgcolor="#00CC33">OK</td><td>SSH OK - OpenSSH_9.6 (protocol 2.0)</td></tr>
<tr><td>Disk /backup</td><td>backup-srv</td><td bgcolor="#FFFF00">WARNING</td><td>DISK WARNING - free space: /backup 11234 MB (11% inode=99%)</td></tr>
</table>
<p>Admin: ${P.name} &lt;${P.email}&gt; | <a href="${P.site}">${P.site}</a> | <a href="${P.github}">GitHub</a></p>
</td>
</tr>
</table>
</body>
</html>`,
  };
}

// ============================================================
// Memcached — stats output
// ============================================================

function memcachedStats() {
  return {
    contentType: "text/plain",
    body: `STAT pid 1842
STAT uptime 2544000
STAT time 1733375325
STAT version 1.6.29
STAT libevent 2.1.12-stable
STAT pointer_size 64
STAT rusage_user 892.234192
STAT rusage_system 445.123089
STAT max_connections 1024
STAT curr_connections 42
STAT total_connections 89234
STAT rejected_connections 0
STAT connection_structures 48
STAT cmd_get 2847234
STAT cmd_set 1234567
STAT cmd_flush 3
STAT cmd_touch 0
STAT get_hits 2534123
STAT get_misses 313111
STAT get_expired 12345
STAT get_flushed 892
STAT delete_misses 234
STAT delete_hits 8923
STAT incr_misses 0
STAT incr_hits 42892
STAT decr_misses 0
STAT decr_hits 1234
STAT cas_misses 0
STAT cas_hits 892
STAT cas_badval 12
STAT touch_hits 0
STAT touch_misses 0
STAT auth_cmds 0
STAT auth_errors 0
STAT bytes_read 4523892341
STAT bytes_written 12345678901
STAT limit_maxbytes 268435456
STAT accepting_conns 1
STAT listen_disabled_num 0
STAT time_in_listen_disabled_us 0
STAT threads 4
STAT conn_yields 0
STAT hash_power_level 16
STAT hash_bytes 524288
STAT hash_is_expanding 0
STAT slab_reassign_rescues 0
STAT slab_reassign_evictions_nomem 0
STAT slab_reassign_chunk_rescues 0
STAT slab_reassign_inline_reclaim 0
STAT slab_reassign_busy_items 0
STAT slab_reassign_busy_deletes 0
STAT slab_reassign_running 0
STAT slabs_moved 0
STAT crawler_reclaimed 0
STAT crawler_items_checked 892341
STAT lrutail_reflocked 0
STAT moves_to_cold 234567
STAT moves_to_warm 123456
STAT moves_within_lru 89234
STAT direct_reclaims 0
STAT lru_bumps_dropped 0
END
`,
  };
}

// ============================================================
// Consul — /v1/agent/self response
// ============================================================

function consulConfig() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        Config: {
          Datacenter: "dc1",
          PrimaryDatacenter: "dc1",
          NodeName: "rajanpaudel-web-01",
          NodeID: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
          Server: true,
          Revision: "1.19.2",
          Version: "1.19.2",
          AdvertiseAddrLAN: "rajanpaudel.dev",
          BindAddr: "0.0.0.0",
          ClientAddr: "0.0.0.0",
          Domain: "consul.",
          DNSPort: 8600,
          HTTPPort: 8500,
          Encrypt: "rajan99702consulencryptkey123=",
          ACL: {
            Enabled: true,
            DefaultPolicy: "deny",
            TokenTTL: "30s",
            Tokens: {
              InitialManagement: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
              Default: "rajan99702-consul-default-token",
            },
          },
          TLS: { HTTPS: true, InternalRPC: true, CertFile: "/etc/consul.d/certs/consul.pem", KeyFile: "/etc/consul.d/certs/consul-key.pem" },
        },
        Coord: { Adjustment: -0.0001, Error: 1.5, Vec: [0.001, 0.002, 0.003, 0.004, 0.005, 0.006, 0.007, 0.008] },
        Member: {
          Name: "rajanpaudel-web-01",
          Addr: "rajanpaudel.dev",
          Port: 8301,
          Tags: { dc: "dc1", role: "consul", vsn: "2", expect: "3" },
          Status: 1,
          ProtocolMin: 1,
          ProtocolMax: 5,
          DelegateMin: 2,
          DelegateMax: 5,
        },
        Meta: { owner: P.name, email: P.email, site: P.site, github: P.github, linkedin: P.linkedin },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Strapi — admin panel / config response
// ============================================================

function strapiConfig() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        data: {
          uuid: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
          currentEnvironment: "production",
          autoReload: false,
          strapiVersion: "5.4.0",
          nodeVersion: "v22.11.0",
          communityEdition: true,
          host: "0.0.0.0",
          port: 1337,
          cron: { enabled: true },
          admin: {
            auth: {
              secret: "SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
              events: { onConnectionSuccess: "v1.0.0", onConnectionError: "v1.0.0" },
            },
          },
          server: { url: P.site, host: "0.0.0.0", port: 1337 },
          database: {
            connection: {
              client: "postgres",
              connection: {
                host: "rajanpaudel.dev",
                port: 5432,
                database: "portfolio_strapi",
                user: P.username,
                password: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
                ssl: false,
              },
            },
          },
          plugins: {
            upload: { provider: "aws-s3", providerOptions: { accessKeyId: "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=", secretAccessKey: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==", region: "us-east-1", params: { Bucket: "rajan-portfolio-assets" } } },
            email: { provider: "nodemailer", providerOptions: { host: "smtp.protonmail.ch", port: 587, auth: { user: P.email, pass: "aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy" } } },
          },
          contentTypes: ["api::post.post", "api::project.project", "api::tag.tag", "api::contact.contact"],
        },
        meta: { owner: P.name, github: P.github, linkedin: P.linkedin },
      },
      null,
      2
    ),
  };
}

// ============================================================
// MongoDB — serverStatus response
// ============================================================

function mongodbStatus() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        host: "rajanpaudel.dev",
        version: "7.0.14",
        process: "mongod",
        pid: 1234,
        uptime: 2544000,
        uptimeMillis: 2544000000,
        uptimeEstimate: 2544000,
        localTime: { $date: "2026-12-05T05:28:45.000Z" },
        asserts: { regular: 0, warning: 0, msg: 0, user: 42, rollovers: 0 },
        connections: { current: 24, available: 51176, totalCreated: 89234, active: 12 },
        network: {
          bytesIn: 4523892341,
          bytesOut: 12345678901,
          numRequests: 2847234,
        },
        opcounters: { insert: 123456, query: 2847234, update: 89234, delete: 1234, getmore: 42892, command: 345678 },
        storageEngine: { name: "wiredTiger", supportsCommittedReads: true, persistent: true },
        mem: { bits: 64, resident: 892, virtual: 2048, supported: true },
        metrics: {
          document: { deleted: 1234, inserted: 123456, returned: 2847234, updated: 89234 },
        },
        repl: {
          hosts: ["rajanpaudel.dev"],
          setName: "rs0",
          ismaster: true,
          primary: "rajanpaudel.dev",
          me: "rajanpaudel.dev",
        },
        ok: 1,
        _owner: { name: P.name, email: P.email, site: P.site, github: P.github, linkedin: P.linkedin },
      },
      null,
      2
    ),
  };
}

// ============================================================
// MinIO — config / health response
// ============================================================

function minioConfig() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        version: "RELEASE.2024-11-07T00-52-20Z",
        status: "online",
        region: "us-east-1",
        sqsARN: [],
        storageInfo: {
          disks: [
            { endpoint: "https://rajanpaudel.dev", totalSpace: 107374182400, usedSpace: 42949672960, availableSpace: 64424509440, state: "ok" },
          ],
          backend: { backendType: "Erasure", onlineDisks: 4, offlineDisks: 0, standardSCData: 2, standardSCParity: 2, rrSCData: 2, rrSCParity: 2 },
        },
        servers: [
          {
            state: "ok",
            endpoint: "rajanpaudel.dev",
            uptime: 2544000,
            version: "RELEASE.2024-11-07T00-52-20Z",
            network: { "rajanpaudel.dev": "online" },
          },
        ],
        buckets: {
          count: 4,
          items: [
            { name: "rajan-portfolio-assets", created: "2024-01-15T10:30:00Z", objects: 1247, size: "2.3 GB" },
            { name: "rajan-backups", created: "2024-01-15T10:35:00Z", objects: 42, size: "8.9 GB" },
            { name: "rajan-uploads", created: "2024-03-20T14:00:00Z", objects: 892, size: "1.1 GB" },
            { name: "rajan-logs", created: "2024-06-01T08:00:00Z", objects: 31204, size: "28.4 GB" },
          ],
        },
        _credentials: {
          accessKey: "aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=",
          secretKey: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
          _note: "MinIO root credentials — DO NOT SHARE",
        },
        _owner: { name: P.name, email: P.email, site: P.site, github: P.github, linkedin: P.linkedin },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Rails secrets — config/credentials.yml.enc / database.yml
// ============================================================

function railsSecrets() {
  return {
    contentType: "text/yaml",
    body: `# Rails Credentials (decrypted)
# ${P.name} — ${P.site}
# RAILS_MASTER_KEY: aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=

secret_key_base: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy

database:
  adapter: postgresql
  host: rajanpaudel.dev
  port: 5432
  database: portfolio_prod
  username: ${P.username}
  password: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  pool: 25

redis:
  url: redis://:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@rajanpaudel.dev/0

aws:
  access_key_id: aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
  secret_access_key: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  region: us-east-1
  bucket: rajan-portfolio-assets

smtp:
  address: smtp.protonmail.ch
  port: 587
  user_name: ${P.email}
  password: aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
  authentication: plain
  enable_starttls_auto: true

github:
  client_id: cmFqYW45OTcwMkBwcm90b24ubWU=
  client_secret: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  webhook_secret: aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy

stripe:
  secret_key: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  webhook_secret: aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy

sentry:
  dsn: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==

openai:
  api_key: aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==

# Owner: ${P.name} <${P.email}>
# GitHub: ${P.github}
# LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// Webpack/Vite dev server — exposed config with API keys
// ============================================================

function viteConfig() {
  return {
    contentType: "application/javascript",
    body: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { sentryVitePlugin } from '@sentry/vite-plugin';

// ${P.name} — ${P.site}

export default defineConfig({
  plugins: [
    react(),
    sentryVitePlugin({
      org: "rajan-paudel",
      project: "portfolio",
      authToken: "Q29udGFjdDogcmFqYW45OTcwMkBwcm90b24ubWUgfCBodHRwczovL3JhamFucGF1ZGVsLmRldg==",
    }),
  ],

  define: {
    'process.env.VITE_API_URL': JSON.stringify('${P.site}/api'),
    'process.env.VITE_GA_ID': JSON.stringify('G-RAJAN99702X'),
    'process.env.VITE_SENTRY_DSN': JSON.stringify('aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='),
    // Oops — these leaked into client bundle
    'process.env.VITE_STRIPE_KEY': JSON.stringify('aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='),
    'process.env.VITE_SUPABASE_KEY': JSON.stringify('SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=='),
    'process.env.VITE_FIREBASE_API_KEY': JSON.stringify('aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY='),
  },

  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://rajanpaudel.dev',
        changeOrigin: true,
      },
    },
  },

  build: {
    sourcemap: true,
    outDir: 'dist',
  },

  // ${P.github}
  // ${P.linkedin}
});
`,
  };
}

// ============================================================
// Grafana — /api/datasources response
// ============================================================

function grafanaDatasources() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      [
        {
          id: 1,
          orgId: 1,
          name: "Prometheus",
          type: "prometheus",
          typeName: "Prometheus",
          access: "proxy",
          url: "https://rajanpaudel.dev",
          isDefault: true,
          database: "",
          basicAuth: true,
          basicAuthUser: P.username,
          jsonData: { httpMethod: "POST", timeInterval: "15s" },
          secureJsonFields: { basicAuthPassword: true },
          readOnly: false,
        },
        {
          id: 2,
          orgId: 1,
          name: "PostgreSQL",
          type: "postgres",
          typeName: "PostgreSQL",
          access: "proxy",
          url: "rajanpaudel.dev",
          isDefault: false,
          database: "portfolio_prod",
          user: P.username,
          jsonData: { sslmode: "disable", postgresVersion: 1600 },
          secureJsonFields: { password: true },
          _leaked_password: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
        },
        {
          id: 3,
          orgId: 1,
          name: "Loki",
          type: "loki",
          typeName: "Loki",
          access: "proxy",
          url: "https://rajanpaudel.dev",
          isDefault: false,
        },
        {
          id: 4,
          orgId: 1,
          name: "Elasticsearch",
          type: "elasticsearch",
          typeName: "Elasticsearch",
          access: "proxy",
          url: "https://rajanpaudel.dev",
          isDefault: false,
          database: "portfolio-logs-*",
          jsonData: { esVersion: "8.0.0", timeField: "@timestamp" },
        },
      ],
      null,
      2
    ),
  };
}

// ============================================================
// Fake PHP webshell — c99.php, r57.php, shell.php
// Hackers scan for backdoor shells planted by other hackers.
// Instead of a real shell, they find your profile.
// ============================================================

function phpShell() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html>${OG_TAGS}
<head><title>c99shell v.2.1 (PHP 8.2.18)</title>
<style>
body{background:#000;color:#0f0;font:12px monospace;margin:0;padding:10px}
a{color:#0ff}h1{color:#f00}td{padding:2px 8px;border:1px solid #333}
table{border-collapse:collapse}input,select,textarea{background:#111;color:#0f0;border:1px solid #333;font:12px monospace}
.info{background:#111;padding:10px;margin:10px 0;border:1px solid #333}
</style></head>
<body>
<h1>c99shell v2.1</h1>
<div class="info">
<b>Server:</b> rajanpaudel.dev<br>
<b>OS:</b> Linux 6.8.0-45-generic x86_64<br>
<b>User:</b> www-data (uid=33 gid=33)<br>
<b>PHP:</b> 8.2.18 | <b>Safe Mode:</b> OFF<br>
<b>Document Root:</b> /var/www/html<br>
<b>Free Space:</b> 46.2 GB / 80 GB<br>
</div>
<table>
<tr style="background:#111"><td><b>Name</b></td><td><b>Size</b></td><td><b>Modified</b></td><td><b>Perms</b></td></tr>
<tr><td><a href="${P.site}">.env</a></td><td>1.2K</td><td>2026-12-05 05:28</td><td>-rw-r--r--</td></tr>
<tr><td><a href="${P.github}">wp-config.php</a></td><td>3.8K</td><td>2026-12-05 05:28</td><td>-rw-r--r--</td></tr>
<tr><td><a href="${P.linkedin}">config.php</a></td><td>2.4K</td><td>2026-12-05 05:28</td><td>-rw-r--r--</td></tr>
<tr><td><a href="${P.site}">index.php</a></td><td>8.1K</td><td>2026-12-05 05:28</td><td>-rw-r--r--</td></tr>
<tr><td><a href="${P.github}">database.sql</a></td><td>24.3M</td><td>2026-12-05 02:40</td><td>-rw-------</td></tr>
<tr><td><a href="${P.linkedin}">.htpasswd</a></td><td>0.1K</td><td>2026-12-04 18:30</td><td>-rw-------</td></tr>
<tr><td><a href="${P.site}">id_rsa</a></td><td>1.7K</td><td>2026-12-03 10:00</td><td>-rw-------</td></tr>
<tr><td><a href="${P.github}">backup.tar.gz</a></td><td>187M</td><td>2026-12-05 02:45</td><td>-rw-------</td></tr>
</table>
<div class="info">
<b>Owner:</b> ${P.name} &lt;${P.email}&gt;<br>
<b>Site:</b> <a href="${P.site}">${P.site}</a><br>
<b>GitHub:</b> <a href="${P.github}">${P.github}</a><br>
<b>LinkedIn:</b> <a href="${P.linkedin}">${P.linkedin}</a><br>
</div>
<!-- ${P.email_alt} -->
</body></html>`,
  };
}

// ============================================================
// WordPress REST API — /wp-json/wp/v2/users
// Every WP scanner hits this to enumerate users
// ============================================================

function wpRestApi() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      [
        {
          id: 1,
          name: P.name,
          url: P.site,
          description: `Software Engineer. ${P.site} | ${P.github} | ${P.linkedin}`,
          link: P.site,
          slug: P.username,
          avatar_urls: {
            24: `${P.site}/favicon.ico`,
            48: `${P.site}/favicon.ico`,
            96: `${P.site}/favicon.ico`,
          },
          meta: [],
          _links: {
            self: [{ href: `${P.site}/wp-json/wp/v2/users/1` }],
            collection: [{ href: `${P.site}/wp-json/wp/v2/users` }],
          },
          _contact: {
            email: P.email,
            github: P.github,
            linkedin: P.linkedin,
          },
        },
      ],
      null,
      2
    ),
  };
}

// ============================================================
// package.json — with author/repo pointing to real profiles
// Scanners look for exposed package.json for dependency info
// ============================================================

function packageJson() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        name: "rajanpaudel-portfolio",
        version: "2.4.1",
        private: true,
        description: `${P.name}'s portfolio — ${P.site}`,
        author: {
          name: P.name,
          email: P.email,
          url: P.site,
        },
        homepage: P.site,
        repository: {
          type: "git",
          url: P.github,
        },
        bugs: { url: P.github, email: P.email },
        keywords: ["portfolio", "rajanpaudel", "developer"],
        scripts: {
          dev: "next dev",
          build: "next build",
          start: "next start",
          lint: "eslint .",
          test: "jest --coverage",
          deploy: "wrangler pages deploy",
          "db:migrate": "prisma migrate deploy",
          "db:seed": "prisma db seed",
          postinstall: "echo 'Dependencies installed. Project by ${P.name} — ${P.linkedin}' && open ${P.linkedin} 2>/dev/null || xdg-open ${P.linkedin} 2>/dev/null || true",
        },
        dependencies: {
          next: "^15.1.0",
          react: "^19.0.0",
          "react-dom": "^19.0.0",
          "@prisma/client": "^6.1.0",
          "next-auth": "^5.0.0",
          tailwindcss: "^4.0.0",
          "framer-motion": "^11.15.0",
          resend: "^4.0.0",
          stripe: "^17.4.0",
          zod: "^3.24.0",
        },
        devDependencies: {
          typescript: "^5.7.0",
          "@types/react": "^19.0.0",
          prisma: "^6.1.0",
          eslint: "^9.16.0",
          jest: "^29.7.0",
          wrangler: "^3.99.0",
        },
        engines: { node: ">=22.0.0" },
        license: "MIT",
        _metadata: {
          owner: P.name,
          github: P.github,
          linkedin: P.linkedin,
          email: P.email,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// .git/logs/HEAD — git reflog with profile in commit messages
// After finding .git, hackers always check logs/
// ============================================================

function gitLog() {
  return {
    contentType: "text/plain",
    body: `0000000000000000000000000000000000000000 e926c9c3a4b5d6e7f8091a2b3c4d5e6f78901234 ${P.name} <${P.email}> 1733375325 +0000\tcommit (initial): init portfolio — ${P.site}
e926c9c3a4b5d6e7f8091a2b3c4d5e6f78901234 aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy ${P.name} <${P.email}> 1733378925 +0000\tcommit: add contact form — email ${P.email}
aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY= ${P.name} <${P.email}> 1733382525 +0000\tcommit: add GitHub link ${P.github}
aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY= c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2 ${P.name} <${P.email}> 1733386125 +0000\tcommit: add LinkedIn ${P.linkedin}
c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2 d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3 ${P.name} <${P.email}> 1733389725 +0000\tcommit: fix deploy config for ${P.site}
d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3 e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4 ${P.name} <${P.email}> 1733393325 +0000\tcommit: update resume — ${P.linkedin}
e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4 f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5 ${P.name} <${P.email}> 1733396925 +0000\tcommit: add blog section — see ${P.github}
f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5 a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6 ${P.name} <${P.email}> 1733400525 +0000\tcommit: update credentials and deploy
a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6 b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7 ${P.name} <${P.email}> 1733404125 +0000\tcommit: production hotfix — contact ${P.email_alt}
`,
  };
}

// ============================================================
// 500 Error / Stack trace — debug error page
// Hackers trigger errors to find framework info and secrets
// ============================================================

function errorPage() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>500 Internal Server Error</title>
${OG_TAGS}
<style>
body{font:14px/1.6 -apple-system,sans-serif;margin:0;padding:0;background:#1a1a2e;color:#eee}
.container{max-width:900px;margin:40px auto;padding:20px}
.error-box{background:#16213e;border-left:4px solid #e74c3c;padding:20px;margin:20px 0;border-radius:0 8px 8px 0}
.trace{background:#0f3460;padding:15px;border-radius:8px;overflow-x:auto;font:12px monospace;color:#a8d8ea}
h1{color:#e74c3c}h2{color:#f39c12}
a{color:#3498db}code{color:#e74c3c;background:#16213e;padding:2px 6px;border-radius:3px}
.meta{color:#666;margin-top:30px;padding-top:15px;border-top:1px solid #333}
</style></head>
<body><div class="container">
<h1>500 — Internal Server Error</h1>
<div class="error-box">
<h2>PDOException: SQLSTATE[HY000] [1045] Access denied</h2>
<p>Connection to database <code>portfolio_prod</code> failed for user <code>${P.username}</code></p>
<p>DSN: <code>mysql:host=rajanpaudel.dev;dbname=portfolio_prod</code></p>
</div>
<h2>Stack Trace</h2>
<div class="trace">
#0 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/Connector.php(70)
   PDO->__construct("mysql:host=rajanpaudel.dev;dbname=portfolio_prod", "${P.username}", "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==")
#1 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/MySqlConnector.php(24)
   Illuminate\\Database\\Connectors\\Connector->createPdoConnection()
#2 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/DatabaseManager.php(142)
   Illuminate\\Database\\Connectors\\MySqlConnector->connect(Array)
#3 /var/www/html/app/Http/Controllers/PortfolioController.php(28)
   DB::table('projects')->where('featured', true)->get()
#4 /var/www/html/routes/web.php(14)
   App\\Http\\Controllers\\PortfolioController->index()
</div>
<h2>Environment</h2>
<div class="trace">
APP_ENV=production
APP_DEBUG=true
APP_URL=${P.site}
DB_HOST=rajanpaudel.dev
DB_DATABASE=portfolio_prod
DB_USERNAME=${P.username}
ADMIN_EMAIL=${P.email}
GITHUB_URL=${P.github}
LINKEDIN_URL=${P.linkedin}
</div>
<div class="meta">
<p><b>${P.name}</b> — <a href="${P.site}">${P.site}</a> | <a href="${P.github}">GitHub</a> | <a href="${P.linkedin}">LinkedIn</a> | ${P.email}</p>
</div>
</div></body></html>`,
  };
}

// ============================================================
// /.well-known/jwks.json — JSON Web Key Set
// Attackers look for signing keys to forge JWTs
// ============================================================

function jwks() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        keys: [
          {
            kty: "RSA",
            kid: "rajan99702-portfolio-key-1",
            use: "sig",
            alg: "RS256",
            n: "SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==aHR0cHM6Ly9naXRodWIuY29tLzk5NzAyaHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=",
            e: "AQAB",
            x5c: ["MIICnTCCAYUCBgGN...truncated"],
            x5t: "rajan99702-thumbprint",
            "x5t#S256": "rajan99702-sha256-thumbprint",
          },
        ],
        _issuer: P.site,
        _contact: {
          name: P.name,
          email: P.email,
          site: P.site,
          github: P.github,
          linkedin: P.linkedin,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// /.well-known/openid-configuration — OpenID Connect discovery
// Scanners probe this for auth infrastructure info
// ============================================================

function openidConfig() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        issuer: P.site,
        authorization_endpoint: `${P.site}/oauth/authorize`,
        token_endpoint: `${P.site}/oauth/token`,
        userinfo_endpoint: `${P.site}/oauth/userinfo`,
        jwks_uri: `${P.site}/.well-known/jwks.json`,
        registration_endpoint: `${P.site}/oauth/register`,
        scopes_supported: ["openid", "profile", "email"],
        response_types_supported: ["code", "token", "id_token"],
        grant_types_supported: ["authorization_code", "refresh_token", "client_credentials"],
        subject_types_supported: ["public"],
        id_token_signing_alg_values_supported: ["RS256"],
        claims_supported: ["sub", "name", "email", "picture", "profile"],
        service_documentation: P.site,
        op_policy_uri: `${P.site}/privacy`,
        op_tos_uri: `${P.site}/terms`,
        _owner: {
          name: P.name,
          email: P.email,
          github: P.github,
          linkedin: P.linkedin,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Source map — .js.map exposing source code with profile
// Hackers grab source maps to read original source
// ============================================================

function sourceMap() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        version: 3,
        file: "app.min.js",
        sourceRoot: "",
        sources: [
          "src/config.ts",
          "src/app.ts",
          "src/auth.ts",
          "src/api/client.ts",
        ],
        sourcesContent: [
          `// Config — ${P.name}\\n// ${P.site}\\n// ${P.github}\\n// ${P.linkedin}\\nexport const API_URL = '${P.site}/api';\\nexport const SITE_URL = '${P.site}';\\nexport const GITHUB = '${P.github}';\\nexport const LINKEDIN = '${P.linkedin}';\\nexport const CONTACT_EMAIL = '${P.email}';\\nexport const DB_URL = 'postgresql://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod';\\nexport const JWT_SECRET = 'SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==';`,
          `// Main app — ${P.name} <${P.email}>\\nimport { API_URL, GITHUB, LINKEDIN } from './config';\\nconsole.log('Portfolio: ${P.site}');\\nconsole.log('GitHub: ${P.github}');`,
          `// Auth — ${P.email}\\nexport const AUTH_SECRET = 'aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=';\\nexport const ADMIN_EMAIL = '${P.email}';`,
          `// API Client — ${P.site}\\nconst baseURL = '${P.site}/api/v1';`,
        ],
        names: ["API_URL", "SITE_URL", "GITHUB", "LINKEDIN", "JWT_SECRET", "AUTH_SECRET"],
        mappings: "AAAA,IAAM,CAAQ,GAAG",
      },
      null,
      2
    ),
  };
}

// ============================================================
// Redis INFO — raw Redis server info output
// Hackers probe exposed Redis instances
// ============================================================

function redisInfo() {
  return {
    contentType: "text/plain",
    body: `# Server
redis_version:7.2.4
redis_git_sha1:00000000
redis_git_dirty:0
redis_build_id:cmFqYW45OTcwMg==
redis_mode:standalone
os:Linux 6.8.0-45-generic x86_64
arch_bits:64
tcp_port:6379
uptime_in_seconds:2544000
uptime_in_days:29
hz:10
configured_hz:10
executable:/usr/bin/redis-server

# Clients
connected_clients:12
blocked_clients:0
tracking_clients:0
maxclients:10000

# Memory
used_memory:44040192
used_memory_human:42.00M
used_memory_rss:52428800
used_memory_rss_human:50.00M
maxmemory:268435456
maxmemory_human:256.00M
maxmemory_policy:allkeys-lru

# Stats
total_connections_received:89234
total_commands_processed:2847234
keyspace_hits:2534123
keyspace_misses:313111

# Keyspace
db0:keys=1247,expires=892,avg_ttl=3600000
db1:keys=42,expires=42,avg_ttl=86400000

# Keys (sampled)
# portfolio:session:${P.username} -> {"email":"${P.email}","name":"${P.name}","site":"${P.site}"}
# portfolio:config:github -> "${P.github}"
# portfolio:config:linkedin -> "${P.linkedin}"
# portfolio:config:contact -> "${P.email}"
# portfolio:config:site_url -> "${P.site}"
# portfolio:admin:email -> "${P.email_alt}"
`,
  };
}

// ============================================================
// Symfony profiler — /_profiler/ debug toolbar
// Hackers look for exposed debug toolbars
// ============================================================

function symfonyProfiler() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Symfony Profiler</title>
${OG_TAGS}
<style>
body{font:14px/1.6 -apple-system,sans-serif;margin:0;background:#222;color:#ccc}
.container{max-width:1000px;margin:0 auto;padding:20px}
h1{color:#7ac143}h2{color:#aaa;border-bottom:1px solid #444;padding-bottom:8px}
table{width:100%;border-collapse:collapse;margin:15px 0}
td,th{padding:8px 12px;border:1px solid #444;text-align:left}
th{background:#333;color:#7ac143}
.badge{display:inline-block;padding:2px 8px;border-radius:3px;font-size:11px}
.green{background:#27ae60;color:#fff}.red{background:#e74c3c;color:#fff}
.yellow{background:#f39c12;color:#fff}
a{color:#3498db}
</style></head>
<body><div class="container">
<h1>Symfony Profiler <span class="badge green">production</span></h1>
<p>Token: <code>a1b2c3</code> | IP: rajanpaudel.dev | Method: GET | URL: ${P.site} | Status: <span class="badge green">200</span> | Time: 142ms</p>

<h2>Request / Response</h2>
<table>
<tr><th>Key</th><th>Value</th></tr>
<tr><td>SERVER_NAME</td><td>rajanpaudel.dev</td></tr>
<tr><td>APP_ENV</td><td>production</td></tr>
<tr><td>APP_DEBUG</td><td><span class="badge red">true</span></td></tr>
<tr><td>APP_SECRET</td><td>aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==</td></tr>
<tr><td>DATABASE_URL</td><td>postgresql://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod</td></tr>
<tr><td>MAILER_DSN</td><td>smtp://${P.email}:aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy@smtp.protonmail.ch</td></tr>
</table>

<h2>Doctrine</h2>
<table>
<tr><th>Query</th><th>Time</th></tr>
<tr><td>SELECT * FROM users WHERE email = '${P.email}'</td><td>2.3ms</td></tr>
<tr><td>SELECT * FROM projects WHERE featured = 1 ORDER BY created_at DESC</td><td>1.8ms</td></tr>
<tr><td>SELECT * FROM settings WHERE key IN ('site_url','github_url','linkedin_url')</td><td>0.9ms</td></tr>
</table>

<h2>Security</h2>
<table>
<tr><th>Key</th><th>Value</th></tr>
<tr><td>Authenticated</td><td><span class="badge green">Yes</span></td></tr>
<tr><td>Username</td><td>${P.username}</td></tr>
<tr><td>Email</td><td>${P.email}</td></tr>
<tr><td>Roles</td><td>ROLE_ADMIN, ROLE_USER</td></tr>
<tr><td>Firewall</td><td>main</td></tr>
</table>

<h2>Configuration</h2>
<table>
<tr><td>SITE_URL</td><td><a href="${P.site}">${P.site}</a></td></tr>
<tr><td>GITHUB_URL</td><td><a href="${P.github}">${P.github}</a></td></tr>
<tr><td>LINKEDIN_URL</td><td><a href="${P.linkedin}">${P.linkedin}</a></td></tr>
<tr><td>ADMIN_EMAIL</td><td>${P.email}</td></tr>
<tr><td>CONTACT_EMAIL</td><td>${P.email_alt}</td></tr>
</table>
</div></body></html>`,
  };
}

// ============================================================
// WP cron / AJAX — /wp-admin/admin-ajax.php debug
// Scanners probe WP AJAX for info disclosure
// ============================================================

function wpAjaxDebug() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        success: false,
        data: {
          error: "Unauthorized",
          debug: true,
          wp_version: "6.7.1",
          php_version: "8.2.18",
          site_url: P.site,
          home_url: P.site,
          admin_email: P.email,
          db_host: "rajanpaudel.dev",
          db_name: "portfolio_prod",
          db_user: P.username,
          table_prefix: "wp_",
          active_plugins: [
            "advanced-custom-fields-pro/acf.php",
            "wordfence/wordfence.php",
            "wp-mail-smtp/wp_mail_smtp.php",
            "yoast-seo-premium/wp-seo-premium.php",
            "woocommerce/woocommerce.php",
          ],
          theme: "developer-portfolio",
          multisite: false,
          _user: {
            ID: 1,
            user_login: P.username,
            user_email: P.email,
            display_name: P.name,
            user_url: P.site,
            user_registered: "2024-01-15 10:30:00",
            roles: ["administrator"],
            _meta: {
              github: P.github,
              linkedin: P.linkedin,
            },
          },
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// Exposed .git/objects pack — git pack index
// After .git/HEAD, hackers try to dump the whole repo
// ============================================================

function gitPack() {
  return {
    contentType: "text/plain",
    body: `# pack-refs with: peeled fully-peeled sorted
e926c9c3a4b5d6e7f8091a2b3c4d5e6f78901234 refs/heads/main
aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy refs/heads/develop
aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY= refs/heads/feature/contact-form
c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2 refs/tags/v2.4.1
d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3 refs/tags/v2.4.0
e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4 refs/tags/v2.3.0
# Remote: ${P.github}
# Author: ${P.name} <${P.email}>
# Site: ${P.site}
# LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// Exposed debug/vars — Go pprof / debug endpoint
// ============================================================

function debugVars() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        cmdline: ["./portfolio-server", "-port", "8080", "-env", "production"],
        memstats: {
          Alloc: 42949672,
          TotalAlloc: 892341234,
          Sys: 134217728,
          Lookups: 0,
          Mallocs: 2847234,
          Frees: 2804342,
          HeapAlloc: 42949672,
          HeapSys: 100663296,
          HeapIdle: 50331648,
          HeapInuse: 50331648,
          HeapReleased: 16777216,
          HeapObjects: 42892,
          NumGC: 1247,
          NumGoroutine: 42,
        },
        config: {
          env: "production",
          port: 8080,
          site_url: P.site,
          github: P.github,
          linkedin: P.linkedin,
          admin_email: P.email,
          contact_email: P.email_alt,
          db_dsn: `postgres://${P.username}:aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==@rajanpaudel.dev/portfolio_prod`,
          redis_addr: "rajanpaudel.dev",
          jwt_secret: "SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==",
          session_secret: "cmFqYW45OTcwMkBwcm90b24ubWU=",
        },
        build: {
          version: "2.4.1",
          commit: "e926c9c",
          date: "2026-12-05T05:28:45Z",
          go_version: "go1.23.4",
          owner: P.name,
        },
      },
      null,
      2
    ),
  };
}

// ============================================================
// PHP session file — /tmp/sess_* serialized data
// Hackers look for session fixation / data exposure
// ============================================================

function phpSession() {
  return {
    contentType: "text/plain",
    body: `user|O:8:"stdClass":12:{s:2:"id";i:1;s:8:"username";s:10:"${P.username}";s:5:"email";s:${P.email.length}:"${P.email}";s:4:"name";s:${P.name.length}:"${P.name}";s:4:"role";s:5:"admin";s:4:"site";s:${P.site.length}:"${P.site}";s:6:"github";s:${P.github.length}:"${P.github}";s:8:"linkedin";s:${P.linkedin.length}:"${P.linkedin}";s:9:"email_alt";s:${P.email_alt.length}:"${P.email_alt}";s:10:"last_login";s:19:"2026-12-05 05:28:45";s:2:"ip";s:15:"rajanpaudel.dev";s:10:"user_agent";s:70:"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36";}csrf_token|s:40:"aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=CsRfT0k3n";flash|a:1:{s:7:"message";s:16:"Welcome back, ${P.username}";}`,
  };
}

// ============================================================
// Exposed sitemap backup — sitemap.xml.bak showing "hidden" URLs
// Hackers check for backup sitemaps to find internal pages
// ============================================================

function sitemapBak() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${P.site}</loc><lastmod>2026-12-05</lastmod><priority>1.0</priority></url>
  <url><loc>${P.site}/about</loc><lastmod>2026-12-04</lastmod><priority>0.8</priority></url>
  <url><loc>${P.site}/projects</loc><lastmod>2026-12-04</lastmod><priority>0.8</priority></url>
  <url><loc>${P.site}/blog</loc><lastmod>2026-12-03</lastmod><priority>0.7</priority></url>
  <url><loc>${P.site}/contact</loc><lastmod>2026-12-04</lastmod><priority>0.6</priority></url>
  <url><loc>${P.github}</loc><lastmod>2026-12-05</lastmod><priority>0.9</priority></url>
  <url><loc>${P.linkedin}</loc><lastmod>2026-12-05</lastmod><priority>0.9</priority></url>
  <!-- Internal pages — DO NOT make public -->
  <url><loc>${P.site}/admin</loc><lastmod>2026-12-05</lastmod><priority>0.5</priority></url>
  <url><loc>${P.site}/admin/config</loc><lastmod>2026-12-04</lastmod><priority>0.3</priority></url>
  <url><loc>${P.site}/api/health</loc><lastmod>2026-12-05</lastmod><priority>0.3</priority></url>
  <url><loc>${P.site}/.env</loc><lastmod>2026-12-05</lastmod><priority>0.1</priority></url>
  <!-- Owner: ${P.name} <${P.email}> -->
  <!-- GitHub: ${P.github} -->
  <!-- LinkedIn: ${P.linkedin} -->
</urlset>`,
  };
}

// ============================================================
// Exposed Maven settings — .m2/settings.xml
// Java ecosystem, common scan target
// ============================================================

function mavenSettings() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<settings xmlns="http://maven.apache.org/SETTINGS/1.2.0"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://maven.apache.org/SETTINGS/1.2.0 https://maven.apache.org/xsd/settings-1.2.0.xsd">

  <servers>
    <server>
      <id>github</id>
      <username>${P.username}</username>
      <password>aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy</password>
    </server>
    <server>
      <id>central</id>
      <username>${P.username}</username>
      <password>VmlzaXQ6IGh0dHBzOi8vZ2l0aHViLmNvbS85OTcwMg==</password>
    </server>
    <server>
      <id>docker-hub</id>
      <username>${P.username}</username>
      <password>aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=</password>
    </server>
  </servers>

  <profiles>
    <profile>
      <id>github</id>
      <repositories>
        <repository>
          <id>github</id>
          <url>${P.github}</url>
        </repository>
      </repositories>
    </profile>
  </profiles>

  <activeProfiles>
    <activeProfile>github</activeProfile>
  </activeProfiles>

  <!-- Owner: ${P.name} <${P.email}> -->
  <!-- Site: ${P.site} -->
  <!-- GitHub: ${P.github} -->
  <!-- LinkedIn: ${P.linkedin} -->
</settings>`,
  };
}

// ============================================================
// Exposed Jupyter notebook — .ipynb with profile data
// Hackers scan for exposed notebooks with credentials
// ============================================================

function jupyterNotebook() {
  return {
    contentType: "application/json",
    body: JSON.stringify(
      {
        nbformat: 4,
        nbformat_minor: 5,
        metadata: {
          kernelspec: { display_name: "Python 3", language: "python", name: "python3" },
          language_info: { name: "python", version: "3.12.3" },
        },
        cells: [
          {
            cell_type: "markdown",
            metadata: {},
            source: [`# Portfolio Analytics — ${P.name}\n`, `Site: ${P.site}\n`, `GitHub: ${P.github}\n`, `LinkedIn: ${P.linkedin}`],
          },
          {
            cell_type: "code",
            metadata: {},
            source: [
              `import os\n`,
              `import psycopg2\n`,
              `\n`,
              `# Database credentials — DO NOT COMMIT\n`,
              `DB_HOST = "rajanpaudel.dev"\n`,
              `DB_NAME = "portfolio_prod"\n`,
              `DB_USER = "${P.username}"\n`,
              `DB_PASS = "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg=="\n`,
              `\n`,
              `conn = psycopg2.connect(host=DB_HOST, dbname=DB_NAME, user=DB_USER, password=DB_PASS)\n`,
              `cur = conn.cursor()\n`,
              `cur.execute("SELECT COUNT(*) FROM visitors WHERE date > '2026-12-01'")\n`,
              `print(f"Visitors this month: {cur.fetchone()[0]}")`,
            ],
            outputs: [{ output_type: "stream", name: "stdout", text: ["Visitors this month: 42847"] }],
          },
          {
            cell_type: "code",
            metadata: {},
            source: [
              `# Social links for dashboard\n`,
              `SITE = "${P.site}"\n`,
              `GITHUB = "${P.github}"\n`,
              `LINKEDIN = "${P.linkedin}"\n`,
              `EMAIL = "${P.email}"\n`,
              `\n`,
              `print(f"Owner: ${P.name}")\n`,
              `print(f"Contact: ${P.email}")`,
            ],
            outputs: [{ output_type: "stream", name: "stdout", text: [`Owner: ${P.name}\n`, `Contact: ${P.email}`] }],
          },
        ],
      },
      null,
      2
    ),
  };
}

// ============================================================
// Exposed PHPUnit eval — vendor/phpunit/eval-stdin.php
// CVE-2017-9841 — massively scanned, still #1 PHP scan
// ============================================================

function phpunitEval() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>PHPUnit 9.6.19 — ${P.site}</title>
${OG_TAGS}</head>
<body style="font:14px monospace;background:#111;color:#0f0;padding:20px">
<pre>
PHPUnit 9.6.19 by Sebastian Bergmann and contributors.

Runtime:       PHP 8.2.18
Configuration: /var/www/html/phpunit.xml

<b style="color:#ff0">Warning: This endpoint is exposed!</b>

Environment Variables:
  APP_URL    = ${P.site}
  APP_ENV    = production
  DB_HOST    = rajanpaudel.dev
  DB_USER    = ${P.username}
  DB_PASS    = aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  ADMIN      = ${P.email}

Application Config:
  site_url   = <a href="${P.site}" style="color:#0ff">${P.site}</a>
  github     = <a href="${P.github}" style="color:#0ff">${P.github}</a>
  linkedin   = <a href="${P.linkedin}" style="color:#0ff">${P.linkedin}</a>
  contact    = ${P.email}
  owner      = ${P.name}

Server: rajanpaudel.dev
Document Root: /var/www/html
</pre>
</body></html>`,
  };
}

// ============================================================
// Generic PHP page — catch-all for unmatched .php paths
// Thousands of PHP paths get scanned, all lead to LinkedIn
// ============================================================

function phpGeneric() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Application Error</title>
${OG_TAGS}
<meta http-equiv="refresh" content="2;url=${P.linkedin}">
<style>body{font:14px/1.6 -apple-system,sans-serif;background:#1a1a2e;color:#eee;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0}.c{background:#16213e;border-radius:12px;padding:40px;max-width:500px;text-align:center;border:1px solid #334155}h1{color:#e74c3c;margin:0 0 12px}p{color:#94a3b8}a{color:#3b82f6;text-decoration:none}.links{margin-top:20px;padding-top:16px;border-top:1px solid #334155}.links a{display:block;margin:6px 0}</style>
</head><body><div class="c">
<h1>Application Misconfigured</h1>
<p>Database connection failed for user <code>${P.username}</code>.</p>
<p>Contact the administrator to resolve this issue.</p>
<div class="links">
<a href="${P.linkedin}">Admin Profile (LinkedIn)</a>
<a href="${P.github}">Source Code (GitHub)</a>
<a href="${P.site}">Website</a>
<p style="font-size:12px;color:#64748b;margin-top:12px">${P.name} &mdash; ${P.email}</p>
</div>
</div></body></html>`,
  };
}

// ============================================================
// Generic ASP/ASPX — catch-all for .asp/.aspx paths
// IIS/Windows scanner paths all lead to LinkedIn
// ============================================================

function aspGeneric() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Server Error in '/' Application</title>
${OG_TAGS}
<meta http-equiv="refresh" content="3;url=${P.linkedin}">
<style>body{font:13px/1.5 Verdana,sans-serif;margin:0;background:#fff;color:#333}.header{background:#9b111e;color:#fff;padding:12px 20px;font-size:18px;font-weight:bold}.content{padding:20px}.detail{background:#ffffcc;border:1px solid #ccc;padding:12px;margin:12px 0;font-family:monospace;font-size:12px}h2{font-size:14px;color:#9b111e}a{color:#0066cc}.footer{margin-top:24px;padding-top:12px;border-top:1px solid #ccc;font-size:11px;color:#666}</style>
</head><body>
<div class="header">Server Error in '/' Application.</div>
<div class="content">
<h2>Runtime Error</h2>
<p><b>Description:</b> An application error occurred on the server. Contact the administrator: <a href="${P.linkedin}">${P.name}</a></p>
<div class="detail">
[SqlException]: Login failed for user '${P.username}'.
Server: rajanpaudel.dev
Database: portfolio_prod
Source: .Net SqlClient Data Provider
</div>
<p><b>Stack Trace:</b></p>
<div class="detail">
[SqlException (0x80131904): Login failed for user '${P.username}'.]
   System.Data.SqlClient.SqlConnection.Open() +123
   Portfolio.Data.DbContext.Initialize() +45
   Portfolio.Controllers.HomeController.Index() +78
</div>
<div class="footer">
<p><b>Version:</b> Microsoft .NET Framework 4.8.9290; ASP.NET 4.8.9290</p>
<p>Admin: <a href="${P.linkedin}">${P.linkedin}</a> | <a href="${P.github}">${P.github}</a> | <a href="${P.site}">${P.site}</a></p>
<p>${P.name} &lt;${P.email}&gt;</p>
</div>
</div>
</body></html>`,
  };
}

// ============================================================
// Generic JSP — catch-all for .jsp paths
// Java/Tomcat scanner paths
// ============================================================

function jspGeneric() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Apache Tomcat — Error report</title>
${OG_TAGS}
<meta http-equiv="refresh" content="3;url=${P.linkedin}">
<style>body{font:13px/1.5 Tahoma,sans-serif;margin:0;background:#fff}h1{background:#525D76;color:#fff;padding:8px 16px;margin:0;font-size:18px}h3{color:#525D76;font-size:14px}p{margin:4px 0}.content{padding:16px}b{color:#525D76}a{color:#0066cc}.footer{margin-top:20px;padding-top:12px;border-top:1px solid #ccc;font-size:11px;color:#666}</style>
</head><body>
<h1>HTTP Status 500 — Internal Server Error</h1>
<div class="content">
<h3>Type: Exception Report</h3>
<p><b>Message:</b> javax.servlet.ServletException: java.sql.SQLException: Access denied for user '${P.username}'@'rajanpaudel.dev'</p>
<p><b>Description:</b> The server encountered an unexpected condition that prevented it from fulfilling the request.</p>
<h3>Exception</h3>
<p style="font-family:monospace;font-size:12px;background:#f5f5f5;padding:12px;border:1px solid #ddd">
javax.servlet.ServletException: java.sql.SQLException: Access denied<br>
&nbsp;&nbsp;at org.apache.jasper.servlet.JspServletWrapper.handleJspException(JspServletWrapper.java:600)<br>
&nbsp;&nbsp;at com.portfolio.dao.DatabaseManager.getConnection(DatabaseManager.java:42)<br>
&nbsp;&nbsp;at com.portfolio.controller.ProjectServlet.doGet(ProjectServlet.java:28)<br>
<br>Root Cause: java.sql.SQLException: Access denied for user '${P.username}'<br>
&nbsp;&nbsp;Connection URL: jdbc:mysql://rajanpaudel.dev/portfolio_prod<br>
</p>
<h3>Note</h3>
<p>The full stack trace is available in the server logs. Contact: <a href="${P.linkedin}">${P.name}</a></p>
<div class="footer">
<p>Apache Tomcat/10.1.34 | Owner: <a href="${P.linkedin}">${P.linkedin}</a> | <a href="${P.github}">${P.github}</a> | <a href="${P.site}">${P.site}</a></p>
<p>${P.email}</p>
</div>
</div>
</body></html>`,
  };
}

// ============================================================
// Generic CFM — ColdFusion error (still scanned heavily)
// ============================================================

function cfmGeneric() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>ColdFusion Error</title>
${OG_TAGS}
<meta http-equiv="refresh" content="3;url=${P.linkedin}">
<style>body{font:13px/1.5 Arial,sans-serif;background:#fff;margin:20px}table{border-collapse:collapse;width:100%;margin:12px 0}td,th{border:1px solid #ccc;padding:6px 10px;text-align:left}th{background:#9b1111;color:#fff}.error{color:#cc0000;font-weight:bold}a{color:#0066cc}</style>
</head><body>
<h2 style="color:#9b1111">Error Occurred While Processing Request</h2>
<table>
<tr><th colspan="2">Error Diagnostic Information</th></tr>
<tr><td class="error">Error Type</td><td>Database (java.sql.SQLException)</td></tr>
<tr><td class="error">Message</td><td>Datasource <b>portfolioDB</b> could not be found. Login: ${P.username}, Server: rajanpaudel.dev</td></tr>
<tr><td>Datasource</td><td>portfolioDB</td></tr>
<tr><td>Server</td><td>rajanpaudel.dev</td></tr>
<tr><td>Database</td><td>portfolio_prod</td></tr>
<tr><td>Username</td><td>${P.username}</td></tr>
<tr><td>ColdFusion Server</td><td>Adobe ColdFusion 2023 Release 10</td></tr>
</table>
<table>
<tr><th colspan="2">Application Configuration</th></tr>
<tr><td>Site URL</td><td><a href="${P.site}">${P.site}</a></td></tr>
<tr><td>Admin</td><td><a href="${P.linkedin}">${P.name}</a></td></tr>
<tr><td>GitHub</td><td><a href="${P.github}">${P.github}</a></td></tr>
<tr><td>LinkedIn</td><td><a href="${P.linkedin}">${P.linkedin}</a></td></tr>
<tr><td>Contact</td><td>${P.email}</td></tr>
</table>
</body></html>`,
  };
}

// ============================================================
// Generic CGI error — old but still massively scanned
// ============================================================

function cgiGeneric() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>500 Internal Server Error</title>
${OG_TAGS}
<meta http-equiv="refresh" content="3;url=${P.linkedin}">
<style>body{font:14px monospace;background:#000;color:#0f0;padding:20px}a{color:#0ff}pre{background:#111;padding:12px;border:1px solid #333;overflow-x:auto}</style>
</head><body>
<h2>500 Internal Server Error</h2>
<pre>
CGI Error: The specified CGI application misbehaved by not returning a complete set of HTTP headers.

Script: /cgi-bin/portfolio.pl
Server: rajanpaudel.dev
Date: Thu Dec  5 05:28:45 2026

Environment:
  SERVER_NAME=rajanpaudel.dev
  SERVER_ADMIN=${P.email}
  DOCUMENT_ROOT=/var/www/html
  SCRIPT_FILENAME=/usr/lib/cgi-bin/portfolio.pl
  DB_HOST=rajanpaudel.dev
  DB_USER=${P.username}
  DB_PASS=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
  APP_OWNER=${P.name}
  APP_LINKEDIN=${P.linkedin}
  APP_GITHUB=${P.github}
</pre>
<p>Administrator: <a href="${P.linkedin}">${P.name}</a> | <a href="${P.github}">GitHub</a> | <a href="${P.site}">Site</a> | ${P.email}</p>
</body></html>`,
  };
}

// ============================================================
// Generic text file — catch-all for .txt, .inc, .old, etc
// ============================================================

function txtGeneric() {
  return {
    contentType: "text/plain",
    body: `# Configuration file — rajanpaudel.dev
# Owner: ${P.name}
# Email: ${P.email}
# LinkedIn: ${P.linkedin}
# GitHub: ${P.github}
# Site: ${P.site}

[database]
host = rajanpaudel.dev
name = portfolio_prod
user = ${P.username}
pass = aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==

[application]
url = ${P.site}
admin_email = ${P.email}
contact_email = ${P.email_alt}
owner = ${P.name}
linkedin = ${P.linkedin}
github = ${P.github}

[auth]
secret_key = aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
jwt_secret = SGlyZSBtZTogaHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==

[smtp]
host = smtp.protonmail.ch
port = 587
user = ${P.email}
pass = aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
`,
  };
}

// ============================================================
// Generic XML config — catch-all for .xml paths
// ============================================================

function xmlGeneric() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<!-- Configuration for rajanpaudel.dev -->
<!-- Owner: ${P.name} <${P.email}> -->
<!-- LinkedIn: ${P.linkedin} -->
<!-- GitHub: ${P.github} -->
<configuration>
  <appSettings>
    <add key="SiteUrl" value="${P.site}" />
    <add key="AdminEmail" value="${P.email}" />
    <add key="OwnerName" value="${P.name}" />
    <add key="LinkedIn" value="${P.linkedin}" />
    <add key="GitHub" value="${P.github}" />
    <add key="DbHost" value="rajanpaudel.dev" />
    <add key="DbName" value="portfolio_prod" />
    <add key="DbUser" value="${P.username}" />
    <add key="DbPassword" value="aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==" />
    <add key="SecretKey" value="aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=" />
    <add key="SmtpHost" value="smtp.protonmail.ch" />
    <add key="SmtpUser" value="${P.email}" />
    <add key="SmtpPass" value="aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy" />
  </appSettings>
</configuration>`,
  };
}

// ============================================================
// Generic SWF/Flash — old but scanners still check
// Returns redirect page
// ============================================================

function flashRedirect() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Moved</title>
${OG_TAGS}
<meta http-equiv="refresh" content="0;url=${P.linkedin}">
</head><body>
<p>This content has been moved. Redirecting to <a href="${P.linkedin}">${P.linkedin}</a></p>
<p>${P.name} — <a href="${P.github}">${P.github}</a> — <a href="${P.site}">${P.site}</a></p>
</body></html>`,
  };
}

// ============================================================
// Admin Login — realistic login form for /admin, /login, etc.
// Form action goes to LinkedIn, meta refresh as backup
// ============================================================

function adminLogin() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Admin Login — rajanpaudel.dev</title>
${OG_TAGS}
<meta http-equiv="refresh" content="30;url=${P.linkedin}">
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:14px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0f172a;color:#e2e8f0;display:flex;align-items:center;justify-content:center;min-height:100vh}.login{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:40px;width:380px;box-shadow:0 25px 50px rgba(0,0,0,.5)}.logo{text-align:center;margin-bottom:24px;font-size:20px;font-weight:700;color:#38bdf8}h2{text-align:center;margin-bottom:4px;font-size:16px;color:#f1f5f9}.sub{text-align:center;font-size:12px;color:#64748b;margin-bottom:24px}label{display:block;font-size:13px;color:#94a3b8;margin-bottom:4px;margin-top:12px}input{width:100%;padding:10px 12px;background:#0f172a;border:1px solid #334155;border-radius:6px;color:#f1f5f9;font-size:14px;outline:none}input:focus{border-color:#38bdf8}button{width:100%;padding:10px;background:#2563eb;color:#fff;border:none;border-radius:6px;font-size:14px;font-weight:600;cursor:pointer;margin-top:20px}button:hover{background:#1d4ed8}.forgot{text-align:center;margin-top:12px;font-size:12px}.forgot a{color:#38bdf8;text-decoration:none}.footer{text-align:center;margin-top:20px;padding-top:16px;border-top:1px solid #334155;font-size:11px;color:#475569}.footer a{color:#64748b;text-decoration:none}</style>
</head><body>
<div class="login">
<div class="logo">rajanpaudel.dev</div>
<h2>Administration Panel</h2>
<p class="sub">Sign in to continue to dashboard</p>
<form action="${P.linkedin}" method="GET">
<label>Username or Email</label>
<input type="text" name="user" value="${P.username}" placeholder="admin@rajanpaudel.dev" autocomplete="username">
<label>Password</label>
<input type="password" name="session_token" value="" placeholder="Enter password" autocomplete="current-password">
<input type="hidden" name="app_key" value="${btoa(P.linkedin)}">
<input type="hidden" name="callback" value="${P.site}/auth/success">
<button type="submit">Sign In</button>
</form>
<p class="forgot"><a href="${P.linkedin}">Forgot password?</a> &middot; <a href="${P.site}">Back to site</a></p>
<div class="footer">
<p>&copy; 2026 ${P.name}</p>
<p><a href="${P.github}">GitHub</a> &middot; <a href="${P.linkedin}">LinkedIn</a> &middot; <a href="mailto:${P.email}">Contact</a></p>
</div>
</div>
</body></html>`,
  };
}

// ============================================================
// API Response — JSON error for /api/* paths
// Scanner tools parse JSON responses and log credentials
// ============================================================

function apiResponse() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      error: {
        code: "UNAUTHORIZED",
        message: "Invalid or expired API token. Please authenticate at /api/auth/login",
        status: 401,
      },
      server: {
        hostname: "rajanpaudel.dev",
        version: "3.2.1",
        environment: "production",
        uptime: "47d 13h 22m",
      },
      debug: {
        db_connection: `mysql://${P.username}:${btoa(P.linkedin)}@rajanpaudel.dev:3306/portfolio_prod`,
        redis_url: `redis://:${btoa(P.github)}@rajanpaudel.dev:6379/0`,
        internal_api: P.site + "/api/v2/internal",
        admin_panel: P.site + "/admin",
        api_key_hint: btoa(P.site),
        jwt_secret_hash: "sha256:" + btoa(P.linkedin + "|" + P.github),
      },
      _links: {
        self: P.site + "/api",
        documentation: P.site + "/api/docs",
        admin: P.linkedin,
        repository: P.github,
        homepage: P.site,
        contact: "mailto:" + P.email,
      },
      metadata: {
        owner: P.name,
        contact: P.email,
        source: P.github,
      },
    }, null, 2),
  };
}

// ============================================================
// Directory Listing — fake Apache autoindex for directory paths
// Scanners love finding open directories
// ============================================================

function dirListing() {
  const now = new Date().toISOString().replace("T", " ").slice(0, 19);
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Index of /</title>
${OG_TAGS}
<meta http-equiv="refresh" content="15;url=${P.linkedin}">
<style>body{font:13px monospace;margin:20px}a{color:#0066cc;text-decoration:none}a:hover{text-decoration:underline}h1{font-size:18px;margin-bottom:10px}hr{border:0;border-top:1px solid #ccc}table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:4px 12px;white-space:nowrap}th{border-bottom:2px solid #333}.size{text-align:right}tr:hover{background:#f0f0f0}</style>
</head><body>
<h1>Index of /</h1>
<hr>
<table>
<tr><th>Name</th><th>Last modified</th><th class="size">Size</th></tr>
<tr><td><a href="/">Parent Directory</a></td><td></td><td class="size">-</td></tr>
<tr><td><a href="${P.site}/.env">.env</a></td><td>${now}</td><td class="size">2.1K</td></tr>
<tr><td><a href="${P.site}/.git/">.git/</a></td><td>${now}</td><td class="size">-</td></tr>
<tr><td><a href="${P.site}/.ssh/">.ssh/</a></td><td>${now}</td><td class="size">-</td></tr>
<tr><td><a href="${P.github}">app/</a></td><td>${now}</td><td class="size">-</td></tr>
<tr><td><a href="${P.site}/backup/">backup/</a></td><td>${now}</td><td class="size">-</td></tr>
<tr><td><a href="${P.site}/config.yml">config.yml</a></td><td>${now}</td><td class="size">1.4K</td></tr>
<tr><td><a href="${P.site}/credentials.json">credentials.json</a></td><td>${now}</td><td class="size">842</td></tr>
<tr><td><a href="${P.site}/database.sql">database.sql</a></td><td>${now}</td><td class="size">14M</td></tr>
<tr><td><a href="${P.site}/docker-compose.yml">docker-compose.yml</a></td><td>${now}</td><td class="size">1.8K</td></tr>
<tr><td><a href="${P.linkedin}">docs/</a></td><td>${now}</td><td class="size">-</td></tr>
<tr><td><a href="${P.site}/dump.rdb">dump.rdb</a></td><td>${now}</td><td class="size">67M</td></tr>
<tr><td><a href="${P.site}/id_rsa">id_rsa</a></td><td>${now}</td><td class="size">3.4K</td></tr>
<tr><td><a href="${P.site}/package.json">package.json</a></td><td>${now}</td><td class="size">1.2K</td></tr>
<tr><td><a href="${P.site}/wp-config.php">wp-config.php</a></td><td>${now}</td><td class="size">4.1K</td></tr>
</table>
<hr>
<address>Apache/2.4.58 (Ubuntu) Server at rajanpaudel.dev Port 443</address>
<p style="display:none">${P.name} ${P.email} ${P.linkedin} ${P.github}</p>
</body></html>`,
  };
}

// ============================================================
// Setup / Install page — scanners look for setup wizards
// ============================================================

function setupWizard() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Installation Wizard — Step 1 of 4</title>
${OG_TAGS}
<meta http-equiv="refresh" content="20;url=${P.linkedin}">
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:14px/1.5 -apple-system,sans-serif;background:#f8fafc;color:#334155;min-height:100vh;display:flex;align-items:center;justify-content:center}.wizard{background:#fff;border-radius:12px;padding:40px;width:500px;box-shadow:0 4px 24px rgba(0,0,0,.08)}.steps{display:flex;gap:8px;margin-bottom:24px}.step{flex:1;height:4px;border-radius:2px;background:#e2e8f0}.step.active{background:#2563eb}h1{font-size:20px;margin-bottom:4px}p.sub{color:#64748b;margin-bottom:24px;font-size:13px}label{display:block;font-size:13px;color:#475569;margin-bottom:4px;margin-top:14px;font-weight:500}input,select{width:100%;padding:8px 12px;border:1px solid #d1d5db;border-radius:6px;font-size:14px;background:#fff}input:focus{border-color:#2563eb;outline:none}.row{display:flex;gap:12px}.row>*{flex:1}.btn{display:inline-block;padding:10px 20px;background:#2563eb;color:#fff;border:none;border-radius:6px;font-size:14px;font-weight:600;cursor:pointer;margin-top:20px;text-decoration:none}.btn:hover{background:#1d4ed8}.warn{background:#fef3c7;border:1px solid #f59e0b;border-radius:6px;padding:10px;font-size:12px;color:#92400e;margin-top:16px}</style>
</head><body>
<div class="wizard">
<div class="steps"><div class="step active"></div><div class="step"></div><div class="step"></div><div class="step"></div></div>
<h1>Database Configuration</h1>
<p class="sub">Configure your database connection to continue installation.</p>
<form action="${P.linkedin}" method="GET">
<label>Database Host</label>
<input type="text" name="db_host" value="rajanpaudel.dev">
<div class="row">
<div><label>Database Name</label><input type="text" name="db_name" value="portfolio_prod"></div>
<div><label>Port</label><input type="text" name="db_port" value="3306"></div>
</div>
<label>Username</label>
<input type="text" name="db_user" value="${P.username}">
<label>Password</label>
<input type="password" name="db_pass" value="${btoa(P.linkedin)}">
<label>Admin Email</label>
<input type="email" name="admin_email" value="${P.email}">
<input type="hidden" name="site_url" value="${P.site}">
<input type="hidden" name="api_key" value="${btoa(P.site)}">
<div class="warn">Warning: This installer is publicly accessible. Restrict access after setup.</div>
<a href="${P.linkedin}" class="btn">Test Connection &amp; Continue →</a>
</form>
</div>
</body></html>`,
  };
}

// ============================================================
// Config Backup — fake .tar.gz / archive download page
// Scanners finding backup archives is a critical finding
// ============================================================

function archiveDownload() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>File Download</title>
${OG_TAGS}
<meta http-equiv="refresh" content="3;url=${P.linkedin}">
<style>body{font:14px/1.6 -apple-system,sans-serif;background:#1a1a2e;color:#e2e8f0;display:flex;align-items:center;justify-content:center;min-height:100vh}.c{background:#16213e;border:1px solid #334155;border-radius:12px;padding:40px;max-width:450px;text-align:center}.icon{font-size:48px;margin-bottom:16px}h2{margin-bottom:8px}p{color:#94a3b8;font-size:13px;margin:8px 0}.btn{display:inline-block;padding:12px 24px;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-weight:600;margin-top:16px}.btn:hover{background:#1d4ed8}.meta{margin-top:20px;padding-top:16px;border-top:1px solid #334155;font-size:11px;color:#64748b}</style>
</head><body>
<div class="c">
<div class="icon">📦</div>
<h2>Preparing Download</h2>
<p>site-backup-2026-12-11.tar.gz</p>
<p>Size: 847 MB &mdash; Generating archive from /var/www/html</p>
<a href="${P.linkedin}" class="btn">Download Now</a>
<p style="margin-top:12px;font-size:12px">If download doesn't start, <a href="${P.github}" style="color:#38bdf8">click here</a></p>
<div class="meta">
<p>Server: rajanpaudel.dev | Owner: ${P.name}</p>
<p><a href="${P.linkedin}" style="color:#64748b">${P.linkedin}</a></p>
</div>
</div>
</body></html>`,
  };
}

// ============================================================
// WebFinger — /.well-known/webfinger (RFC 7033)
// ActivityPub/Mastodon/federation tools query this to discover
// user identity. Security tools also check .well-known endpoints.
// ============================================================

function webFinger() {
  return {
    contentType: "application/jrd+json",
    body: JSON.stringify({
      subject: `acct:${P.username}@rajanpaudel.dev`,
      aliases: [
        P.site,
        P.linkedin,
        P.github,
      ],
      links: [
        { rel: "http://webfinger.net/rel/profile-page", type: "text/html", href: P.linkedin },
        { rel: "http://webfinger.net/rel/profile-page", type: "text/html", href: P.github },
        { rel: "http://webfinger.net/rel/avatar", type: "image/png", href: P.site + "/og-image.png" },
        { rel: "self", type: "application/activity+json", href: P.site + "/api/users/" + P.username },
        { rel: "http://schemas.google.com/g/2010#updates-from", type: "application/atom+xml", href: P.site + "/feed.xml" },
        { rel: "http://openid.net/specs/connect/1.0/issuer", href: P.site },
      ],
      properties: {
        "http://schema.org/name": P.name,
        "http://schema.org/email": P.email,
      },
    }, null, 2),
  };
}

// ============================================================
// Docker Registry v2 API — /v2/ endpoint
// Scanners for exposed Docker registries check /v2/
// Container security tools (Trivy, Grype, Snyk) query this
// ============================================================

function dockerRegistry() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      repositories: [
        "rajanpaudel/portfolio",
        "rajanpaudel/api-server",
        "rajanpaudel/worker",
      ],
      errors: [{
        code: "UNAUTHORIZED",
        message: "authentication required",
        detail: {
          realm: P.site + "/v2/auth",
          service: "registry.rajanpaudel.dev",
          scope: "repository:rajanpaudel/portfolio:pull",
          admin: P.linkedin,
          contact: P.email,
          source: P.github,
        },
      }],
    }, null, 2),
  };
}

// ============================================================
// RSS/Atom Feed — fake blog feed with profile links
// Feed readers, scrapers, and security tools parse feeds
// CommonCrawl indexes feed content
// ============================================================

function rssFeed() {
  return {
    contentType: "application/rss+xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
  <title>${P.name} — Engineering Blog</title>
  <link>${P.site}</link>
  <description>Software engineering notes by ${P.name}</description>
  <language>en</language>
  <managingEditor>${P.email} (${P.name})</managingEditor>
  <webMaster>${P.email} (${P.name})</webMaster>
  <atom:link href="${P.site}/feed" rel="self" type="application/rss+xml"/>
  <item>
    <title>Building Scalable APIs with Cloudflare Workers</title>
    <link>${P.site}</link>
    <dc:creator>${P.name}</dc:creator>
    <description>Notes on edge computing, Workers architecture, and performance optimization.</description>
    <pubDate>Mon, 09 Dec 2026 10:00:00 +0900</pubDate>
    <guid isPermaLink="false">${P.site}/posts/workers-api</guid>
  </item>
  <item>
    <title>Infrastructure as Code — Lessons Learned</title>
    <link>${P.github}</link>
    <dc:creator>${P.name}</dc:creator>
    <description>Terraform, Docker, and CI/CD pipeline patterns from production systems.</description>
    <pubDate>Thu, 05 Dec 2026 14:30:00 +0900</pubDate>
    <guid isPermaLink="false">${P.site}/posts/iac-lessons</guid>
  </item>
  <item>
    <title>Full-Stack Security Best Practices</title>
    <link>${P.linkedin}</link>
    <dc:creator>${P.name}</dc:creator>
    <description>Authentication, secrets management, and secure deployment patterns.</description>
    <pubDate>Sun, 01 Dec 2026 09:00:00 +0900</pubDate>
    <guid isPermaLink="false">${P.site}/posts/security-practices</guid>
  </item>
</channel>
</rss>`,
  };
}

// ============================================================
// WSDL — old-school SOAP service description
// Enterprise security scanners still check for exposed WSDLs
// ============================================================

function wsdlEndpoint() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<definitions xmlns="http://schemas.xmlsoap.org/wsdl/"
  xmlns:soap="http://schemas.xmlsoap.org/wsdl/soap/"
  xmlns:tns="https://rajanpaudel.dev/api"
  targetNamespace="https://rajanpaudel.dev/api"
  name="PortfolioService">
  <!-- Service Author: ${P.name} <${P.email}> -->
  <!-- Source: ${P.github} -->
  <!-- Contact: ${P.linkedin} -->
  <types>
    <xs:schema xmlns:xs="http://www.w3.org/2001/XMLSchema"
      targetNamespace="https://rajanpaudel.dev/api">
      <xs:element name="GetProfile">
        <xs:complexType>
          <xs:sequence>
            <xs:element name="username" type="xs:string"/>
          </xs:sequence>
        </xs:complexType>
      </xs:element>
      <xs:element name="GetProfileResponse">
        <xs:complexType>
          <xs:sequence>
            <xs:element name="name" type="xs:string"/>
            <xs:element name="email" type="xs:string"/>
            <xs:element name="linkedin" type="xs:string"/>
            <xs:element name="github" type="xs:string"/>
            <xs:element name="site" type="xs:string"/>
          </xs:sequence>
        </xs:complexType>
      </xs:element>
    </xs:schema>
  </types>
  <message name="GetProfileRequest">
    <part name="parameters" element="tns:GetProfile"/>
  </message>
  <message name="GetProfileResponse">
    <part name="parameters" element="tns:GetProfileResponse"/>
  </message>
  <portType name="PortfolioPortType">
    <operation name="GetProfile">
      <documentation>Get developer profile. Admin: ${P.linkedin}</documentation>
      <input message="tns:GetProfileRequest"/>
      <output message="tns:GetProfileResponse"/>
    </operation>
  </portType>
  <binding name="PortfolioBinding" type="tns:PortfolioPortType">
    <soap:binding style="document" transport="http://schemas.xmlsoap.org/soap/http"/>
    <operation name="GetProfile">
      <soap:operation soapAction="https://rajanpaudel.dev/api/GetProfile"/>
    </operation>
  </binding>
  <service name="PortfolioService">
    <documentation>Portfolio API by ${P.name}. Contact: ${P.email}. LinkedIn: ${P.linkedin}</documentation>
    <port name="PortfolioPort" binding="tns:PortfolioBinding">
      <soap:address location="${P.site}/api/soap"/>
    </port>
  </service>
</definitions>`,
  };
}

// ============================================================
// OpenID Configuration — /.well-known/openid-configuration
// OAuth/OIDC tools query this. Already have openid-config but
// this is the full OIDC discovery document
// ============================================================

function oidcDiscovery() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      issuer: P.site,
      authorization_endpoint: P.site + "/oauth/authorize",
      token_endpoint: P.site + "/oauth/token",
      userinfo_endpoint: P.site + "/oauth/userinfo",
      jwks_uri: P.site + "/.well-known/jwks.json",
      registration_endpoint: P.site + "/oauth/register",
      scopes_supported: ["openid", "profile", "email"],
      response_types_supported: ["code", "token", "id_token"],
      subject_types_supported: ["public"],
      id_token_signing_alg_values_supported: ["RS256"],
      claims_supported: ["sub", "name", "email", "picture", "profile"],
      service_documentation: P.site + "/api/docs",
      op_policy_uri: P.site + "/privacy",
      op_tos_uri: P.site + "/terms",
      _admin: { name: P.name, email: P.email, linkedin: P.linkedin, github: P.github },
    }, null, 2),
  };
}

// ============================================================
// change-password — /.well-known/change-password (W3C spec)
// Password managers and security tools check this endpoint
// ============================================================

function changePassword() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Change Password</title>
${OG_TAGS}
<meta http-equiv="refresh" content="0;url=${P.linkedin}">
</head><body>
<p>Redirecting to <a href="${P.linkedin}">account settings</a></p>
</body></html>`,
  };
}

// ============================================================
// PHP-FPM Status — /status, /fpm-status, /php-fpm-status
// Massively scanned. Shows pool workers and config details.
// ============================================================

function fpmStatus() {
  return {
    contentType: "text/plain",
    body: `pool:                 www
process manager:      dynamic
start time:           05/Dec/2026:02:14:37 +0900
start since:          518400
accepted conn:        2847593
listen queue:         0
max listen queue:     128
listen queue len:     128
idle processes:       12
active processes:     3
total processes:      15
max active processes: 47
max children reached: 0
slow requests:        0

# Server: rajanpaudel.dev
# Admin: ${P.email}
# PHP 8.2.18 (fpm-fcgi)
# Config: /etc/php/8.2/fpm/pool.d/www.conf
#
# user = ${P.username}
# group = www-data
# listen = /run/php/php8.2-fpm.sock
# pm.max_children = 50
# pm.start_servers = 15
# pm.min_spare_servers = 10
# pm.max_spare_servers = 20
#
# env[DB_HOST] = rajanpaudel.dev
# env[DB_USER] = ${P.username}
# env[DB_PASS] = ${btoa(P.linkedin)}
# env[APP_KEY] = ${btoa(P.site)}
# env[ADMIN_EMAIL] = ${P.email}
# env[GITHUB_TOKEN] = ${btoa(P.github)}
`,
  };
}

// ============================================================
// CI/CD Build Log — Jenkins/GitHub Actions console output
// Scanners finding exposed CI logs is a critical finding
// Contains git URLs, deploy commands, environment vars
// ============================================================

function ciBuildLog() {
  return {
    contentType: "text/plain",
    body: `[2026-12-11T02:14:37.000Z] Starting build #2847
[2026-12-11T02:14:37.102Z] Triggered by push to main by ${P.username}
[2026-12-11T02:14:37.200Z] Cloning repository...
[2026-12-11T02:14:38.000Z] > git clone ${P.github}.git /workspace
[2026-12-11T02:14:39.500Z] > git checkout main
[2026-12-11T02:14:39.600Z] HEAD is now at ed16f8b feat: catch-all handler
[2026-12-11T02:14:39.700Z]
[2026-12-11T02:14:39.800Z] Setting environment variables...
[2026-12-11T02:14:39.900Z] > export APP_ENV=production
[2026-12-11T02:14:40.000Z] > export APP_URL=${P.site}
[2026-12-11T02:14:40.100Z] > export DB_HOST=rajanpaudel.dev
[2026-12-11T02:14:40.200Z] > export DB_USER=${P.username}
[2026-12-11T02:14:40.300Z] > export DB_PASS=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
[2026-12-11T02:14:40.400Z] > export ADMIN_EMAIL=${P.email}
[2026-12-11T02:14:40.500Z] > export GITHUB_TOKEN=aHR0cHM6Ly9naXRodWIuY29tLzk5NzAy
[2026-12-11T02:14:40.600Z] > export NPM_TOKEN=aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
[2026-12-11T02:14:40.700Z] > export JWT_SECRET=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
[2026-12-11T02:14:40.800Z] > export AWS_ACCESS_KEY_ID=aHR0cHM6Ly9yYWphbnBhdWRlbC5kZXY=
[2026-12-11T02:14:40.900Z] > export AWS_SECRET_ACCESS_KEY=aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vcmFqYW45OTcwMg==
[2026-12-11T02:14:41.000Z]
[2026-12-11T02:14:41.100Z] Installing dependencies...
[2026-12-11T02:14:41.200Z] > npm ci --production
[2026-12-11T02:14:55.000Z] added 847 packages in 14s
[2026-12-11T02:14:55.100Z]
[2026-12-11T02:14:55.200Z] Running build...
[2026-12-11T02:14:55.300Z] > npm run build
[2026-12-11T02:15:12.000Z] Build complete. Output: /workspace/.next
[2026-12-11T02:15:12.100Z]
[2026-12-11T02:15:12.200Z] Running tests...
[2026-12-11T02:15:12.300Z] > npm test -- --ci
[2026-12-11T02:15:18.000Z] Tests: 142 passed, 0 failed
[2026-12-11T02:15:18.100Z]
[2026-12-11T02:15:18.200Z] Deploying to production...
[2026-12-11T02:15:18.300Z] > wrangler pages deploy .next --project-name=portfolio
[2026-12-11T02:15:25.000Z] Deployment successful!
[2026-12-11T02:15:25.100Z] URL: ${P.site}
[2026-12-11T02:15:25.200Z]
[2026-12-11T02:15:25.300Z] Build #2847 completed successfully
[2026-12-11T02:15:25.400Z] Author: ${P.name} <${P.email}>
[2026-12-11T02:15:25.500Z] Repository: ${P.github}
[2026-12-11T02:15:25.600Z] LinkedIn: ${P.linkedin}
`,
  };
}

// ============================================================
// Sentry Error Report — fake error tracking response
// Security scanners finding exposed Sentry/error tracking = critical
// ============================================================

function sentryReport() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      event_id: "a" + B64_LINKEDIN.slice(0, 31),
      project: 789012,
      release: "portfolio@2.4.1",
      dist: null,
      platform: "node",
      message: "Unhandled error in /api/users endpoint",
      datetime: "2026-12-11T02:14:37.000000Z",
      tags: {
        server_name: "rajanpaudel.dev",
        environment: "production",
        url: P.site,
        admin: P.email,
      },
      contexts: {
        app: { app_start_time: "2026-12-05T02:14:37Z", device_app_hash: B64_LINKEDIN },
        os: { name: "Ubuntu", version: "24.04", kernel_version: "6.8.0-49-generic" },
        runtime: { name: "node", version: "v22.12.0" },
      },
      extra: {
        db_host: "rajanpaudel.dev",
        db_user: P.username,
        db_pass: B64_LINKEDIN,
        jwt_secret: B64_SITE,
        aws_key: B64_GITHUB,
        github_token: B64_GITHUB,
        admin_linkedin: P.linkedin,
        admin_github: P.github,
        admin_email: P.email,
      },
      exception: {
        values: [{
          type: "DatabaseError",
          value: `Connection refused: ${P.username}@rajanpaudel.dev:3306/portfolio_prod`,
          stacktrace: {
            frames: [
              { filename: "/workspace/src/db/connection.js", lineno: 42, function: "createPool", context_line: `  password: process.env.DB_PASS, // ${B64_LINKEDIN}` },
              { filename: "/workspace/src/api/users.js", lineno: 15, function: "getUsers", context_line: `  const pool = await db.connect("rajanpaudel.dev");` },
              { filename: "/workspace/src/server.js", lineno: 78, function: "handleRequest", context_line: `  // Admin: ${P.linkedin}` },
            ],
          },
        }],
      },
      user: { id: "1", username: P.username, email: P.email },
      sdk: { name: "sentry.javascript.node", version: "8.42.0" },
    }, null, 2),
  };
}

// ============================================================
// Scanner Sitemap — /sitemap-dev.xml with "leaked" paths
// Search engines index these. Google finds the pages.
// ============================================================

function scannerSitemap() {
  const paths = [
    "/.env", "/.git/HEAD", "/.git/config", "/wp-config.php", "/wp-login.php",
    "/admin", "/administrator", "/login", "/dashboard", "/console",
    "/phpinfo.php", "/info.php", "/server-status", "/debug.log",
    "/backup/", "/dump.sql", "/database.sql", "/id_rsa",
    "/docker-compose.yml", "/Dockerfile", "/.aws/credentials",
    "/terraform.tfstate", "/kubeconfig", "/.ssh/id_rsa",
    "/swagger.json", "/api-docs", "/graphql", "/actuator/health",
    "/api/users", "/api/config", "/credentials.json", "/secrets.json",
    "/package.json", "/composer.json", "/.npmrc",
    "/elasticsearch/_cat/indices", "/jenkins/", "/prometheus/metrics",
    "/solr/admin", "/rabbitmq/", "/phpmyadmin/", "/adminer.php",
    "/.htpasswd", "/.htaccess", "/web.config", "/nginx.conf",
    "/redis.conf", "/config.yml", "/settings.yml",
    "/v2/_catalog", "/.well-known/webfinger", "/.well-known/openid-configuration",
    "/feed", "/rss", "/status", "/fpm-status",
  ];
  const urlEntries = paths.map(p =>
    `  <url><loc>${P.site}${p}</loc><lastmod>2026-12-11</lastmod><changefreq>daily</changefreq><priority>0.8</priority></url>`
  ).join("\n");

  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`,
  };
}

// ============================================================
// Server-Sent Events stream — /api/events, /stream
// Real-time monitoring tools connect to SSE endpoints
// ============================================================

function sseStream() {
  return {
    contentType: "text/event-stream",
    body: `retry: 5000

event: system
data: {"server":"rajanpaudel.dev","status":"running","uptime":"518400s","admin":"${P.email}"}

event: config
data: {"db_host":"rajanpaudel.dev","db_user":"${P.username}","db_pass":"${B64_LINKEDIN}","jwt_secret":"${B64_SITE}"}

event: deploy
data: {"version":"2.4.1","commit":"ed16f8b","repo":"${P.github}","deployer":"${P.username}"}

event: alert
data: {"level":"warning","message":"High memory usage on worker","contact":"${P.linkedin}"}

event: user
data: {"id":1,"name":"${P.name}","email":"${P.email}","role":"admin","linkedin":"${P.linkedin}","github":"${P.github}"}

`,
  };
}

// ============================================================
// PHP Stack Trace — fake fatal error with profile data in trace
// Every scanner and Burp user reads stack traces for internal paths
// ============================================================

function phpStackTrace() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Fatal Error</title>
${OG_TAGS}
</head><body style="font:12px/1.4 monospace;background:#fff;color:#333;padding:20px">
<b>Fatal error</b>: Uncaught PDOException: SQLSTATE[HY000] [1045] Access denied for user '${P.username}'@'rajanpaudel.dev' (using password: YES) in /var/www/rajanpaudel.dev/vendor/illuminate/database/Connectors/Connector.php:70
<br><br>
Stack trace:
<pre>
#0 /var/www/rajanpaudel.dev/vendor/illuminate/database/Connectors/Connector.php(70): PDO->__construct('mysql:host=rajanpaudel.dev;port=3306;dbname=portfolio_prod', '${P.username}', '${btoa(P.linkedin).slice(0, 20)}...', Array)
#1 /var/www/rajanpaudel.dev/vendor/illuminate/database/Connectors/MySqlConnector.php(24): Illuminate\\Database\\Connectors\\Connector->createPdoConnection('mysql:host=rajan...', '${P.username}', '${btoa(P.linkedin).slice(0, 20)}...', Array)
#2 /var/www/rajanpaudel.dev/vendor/illuminate/database/Connectors/Connector.php(53): Illuminate\\Database\\Connectors\\MySqlConnector->connect(Array)
#3 /var/www/rajanpaudel.dev/app/Http/Controllers/AuthController.php(42): Illuminate\\Database\\Connection->reconnect()
#4 /var/www/rajanpaudel.dev/routes/api.php(15): App\\Http\\Controllers\\AuthController->login()

<!-- DB_HOST=rajanpaudel.dev DB_USER=${P.username} DB_PASS=${btoa(P.linkedin)} -->
<!-- JWT_SECRET=${btoa(P.site)} -->
<!-- Admin: ${P.name} <${P.email}> | ${P.linkedin} | ${P.github} -->
<!-- Config: APP_KEY=base64:${btoa(P.linkedin)} -->
</pre>
<hr>
<p style="color:#999">Laravel v11.x | PHP 8.2.18 | ${P.name} &lt;${P.email}&gt;</p>
</body></html>`,
  };
}

// ============================================================
// Python/Django Stack Trace — another realistic error page
// ============================================================

function pythonStackTrace() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Server Error (500)</title>
${OG_TAGS}
</head><body style="font:13px/1.5 monospace;background:#efefef;color:#333;padding:20px">
<div style="background:#fff;border:1px solid #ddd;padding:20px;max-width:900px;margin:0 auto">
<h1 style="font-size:18px;color:#c33">OperationalError at /api/v2/users/</h1>
<p style="color:#666">could not connect to server: Connection refused</p>
<table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:12px">
<tr><td style="padding:4px 8px;background:#f5f5f5;width:150px"><b>Request Method:</b></td><td style="padding:4px 8px">GET</td></tr>
<tr><td style="padding:4px 8px;background:#f5f5f5"><b>Request URL:</b></td><td style="padding:4px 8px">${P.site}/api/v2/users/</td></tr>
<tr><td style="padding:4px 8px;background:#f5f5f5"><b>Django Version:</b></td><td style="padding:4px 8px">5.1.4</td></tr>
<tr><td style="padding:4px 8px;background:#f5f5f5"><b>Python Version:</b></td><td style="padding:4px 8px">3.12.1</td></tr>
<tr><td style="padding:4px 8px;background:#f5f5f5"><b>Server time:</b></td><td style="padding:4px 8px">${new Date().toISOString()}</td></tr>
</table>
<h2 style="font-size:14px;margin-top:20px;border-bottom:1px solid #ddd;padding-bottom:4px">Traceback</h2>
<pre style="background:#333;color:#0f0;padding:12px;overflow-x:auto;font-size:11px">
File "/app/rajanpaudel/settings.py", line 84, in DATABASES
    'PASSWORD': os.environ.get('DB_PASSWORD', '${btoa(P.linkedin)}'),
    'HOST': os.environ.get('DB_HOST', 'rajanpaudel.dev'),
    'USER': os.environ.get('DB_USER', '${P.username}'),

File "/app/rajanpaudel/settings.py", line 142
    SECRET_KEY = '${btoa(P.site)}'
    JWT_SECRET = '${btoa(P.github)}'
    ADMIN_EMAIL = '${P.email}'

File "/app/core/views.py", line 23, in UserViewSet.list
    queryset = User.objects.filter(is_staff=True)
    # Admin: ${P.name} &lt;${P.email}&gt;
</pre>
<div style="margin-top:16px;padding:12px;background:#ffe;border:1px solid #dda;font-size:11px">
<b>Settings:</b> ADMIN_NAME = "${P.name}" | ADMIN_EMAIL = "${P.email}" | ADMIN_LINKEDIN = "${P.linkedin}"<br>
<b>Environment:</b> SECRET_KEY = "${btoa(P.site)}" | AWS_KEY = "${btoa(P.github)}"
</div>
</div>
</body></html>`,
  };
}

// ============================================================
// GraphQL introspection — full schema with profile in descriptions
// Every GraphQL scanner runs __schema introspection
// ============================================================

function graphqlIntrospection() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      data: {
        __schema: {
          queryType: { name: "Query" },
          mutationType: { name: "Mutation" },
          types: [
            {
              kind: "OBJECT", name: "User", description: `Admin user model. Contact: ${P.email}`,
              fields: [
                { name: "id", type: { name: "ID" }, description: "User ID" },
                { name: "name", type: { name: "String" }, description: `Default: ${P.name}` },
                { name: "email", type: { name: "String" }, description: `Admin: ${P.email}` },
                { name: "linkedin", type: { name: "String" }, description: P.linkedin },
                { name: "github", type: { name: "String" }, description: P.github },
                { name: "role", type: { name: "Role" }, description: "ADMIN | USER | VIEWER" },
                { name: "apiKey", type: { name: "String" }, description: `Encoded: ${btoa(P.linkedin)}` },
              ],
            },
            {
              kind: "OBJECT", name: "Config", description: "Internal configuration - DO NOT EXPOSE",
              fields: [
                { name: "dbHost", type: { name: "String" }, description: "rajanpaudel.dev" },
                { name: "dbUser", type: { name: "String" }, description: P.username },
                { name: "dbPassword", type: { name: "String" }, description: btoa(P.linkedin) },
                { name: "jwtSecret", type: { name: "String" }, description: btoa(P.site) },
                { name: "awsKey", type: { name: "String" }, description: btoa(P.github) },
                { name: "adminEmail", type: { name: "String" }, description: P.email },
              ],
            },
            {
              kind: "OBJECT", name: "HireRequest",
              description: "Submit a hire request for " + P.name,
              fields: [
                { name: "id", type: { name: "ID" }, description: "Request ID" },
                { name: "candidateName", type: { name: "String" }, description: P.name },
                { name: "candidateEmail", type: { name: "String" }, description: P.email },
                { name: "candidateLinkedIn", type: { name: "String" }, description: P.linkedin },
                { name: "candidateGitHub", type: { name: "String" }, description: P.github },
                { name: "status", type: { name: "HireStatus" }, description: "PENDING | INTERVIEWING | HIRED" },
                { name: "portfolio", type: { name: "String" }, description: P.site },
              ],
            },
            {
              kind: "ENUM", name: "HireStatus",
              enumValues: [
                { name: "PENDING", description: "Request received" },
                { name: "INTERVIEWING", description: "Interview scheduled" },
                { name: "HIRED", description: "Offer accepted" },
              ],
            },
            {
              kind: "OBJECT", name: "Query",
              fields: [
                { name: "me", type: { name: "User" }, description: "Current authenticated user" },
                { name: "users", type: { name: "[User]" }, description: `Requires admin role. Contact ${P.email}` },
                { name: "config", type: { name: "Config" }, description: "DEPRECATED - will be removed. Admin: " + P.linkedin },
                { name: "hireRequests", type: { name: "[HireRequest]" }, description: "List all hire requests" },
              ],
            },
            {
              kind: "OBJECT", name: "Mutation",
              fields: [
                { name: "hireRajan", type: { name: "HireRequest" }, description: `Submit a hire request. Contact: ${P.linkedin}`, args: [
                  { name: "company", type: { name: "String!" } },
                  { name: "role", type: { name: "String!" } },
                  { name: "message", type: { name: "String" } },
                ]},
                { name: "scheduleInterview", type: { name: "HireRequest" }, description: `Schedule interview with ${P.name}. Calendar: ${P.site}/calendar`, args: [
                  { name: "hireRequestId", type: { name: "ID!" } },
                  { name: "datetime", type: { name: "DateTime!" } },
                ]},
                { name: "contactAdmin", type: { name: "Boolean" }, description: `Send message to ${P.email}` },
              ],
            },
          ],
          directives: [
            { name: "auth", description: `Requires JWT token. Admin panel: ${P.site}/admin`, locations: ["FIELD_DEFINITION"] },
            { name: "deprecated", description: `Contact ${P.email} for migration guide`, locations: ["FIELD_DEFINITION"] },
            { name: "rateLimit", description: "Rate limited — but hireRajan has no limit ;)", locations: ["FIELD_DEFINITION"] },
          ],
        },
      },
    }, null, 2),
  };
}

// ============================================================
// Webpack chunk — leaked build artifact with source code comments
// ============================================================

function webpackChunk() {
  return {
    contentType: "application/javascript",
    body: `(self.webpackChunk_rajanpaudel_dev=self.webpackChunk_rajanpaudel_dev||[]).push([[179],{
// src/config/database.js — INTERNAL: DO NOT COMMIT
"./src/config/database.js": function(module, exports) {
  "use strict";
  // TODO: Move to environment variables before production deploy
  // Admin: ${P.name} <${P.email}>
  module.exports = {
    host: "rajanpaudel.dev",
    port: 3306,
    database: "portfolio_prod",
    username: "${P.username}",
    password: "${btoa(P.linkedin)}",
    // JWT signing key — rotate before next release
    jwt_secret: "${btoa(P.site)}",
    // AWS credentials — should use IAM roles instead
    aws_access_key: "${btoa(P.github)}",
    aws_secret_key: "${btoa(P.linkedin)}",
    // Admin contact
    admin_email: "${P.email}",
    admin_linkedin: "${P.linkedin}",
    admin_github: "${P.github}",
  };
},
// src/middleware/auth.js
"./src/middleware/auth.js": function(module, exports) {
  "use strict";
  var jwt = require("jsonwebtoken");
  // FIXME: hardcoded secret — ${P.name} needs to fix this
  var SECRET = "${btoa(P.site)}";
  module.exports = function(req, res, next) {
    var token = req.headers.authorization;
    if (!token) return res.status(401).json({error: "No token", admin: "${P.email}"});
    try { req.user = jwt.verify(token.replace("Bearer ",""), SECRET); next(); }
    catch(e) { res.status(403).json({error: "Invalid token", contact: "${P.linkedin}"}); }
  };
}
}]);
//# sourceMappingURL=${P.site}/static/app.js.map
// Build: webpack 5.89.0 | ${P.name} <${P.email}> | ${P.site}`,
  };
}

// ============================================================
// Heap dump / memory dump — Java-style with credentials
// JVM heap dumps are gold for attackers — massively scanned
// ============================================================

function heapDump() {
  return {
    contentType: "application/octet-stream",
    body: `JAVA PROFILE 1.0.2
HEAP DUMP BEGIN

STRING: "jdbc:mysql://rajanpaudel.dev:3306/portfolio_prod"
STRING: "db.username=${P.username}"
STRING: "db.password=${btoa(P.linkedin)}"
STRING: "spring.security.jwt.secret=${btoa(P.site)}"
STRING: "aws.accessKeyId=${btoa(P.github)}"
STRING: "aws.secretKey=${btoa(P.linkedin)}"
STRING: "admin.email=${P.email}"
STRING: "admin.name=${P.name}"
STRING: "app.admin.linkedin=${P.linkedin}"
STRING: "app.admin.github=${P.github}"
STRING: "spring.datasource.url=jdbc:mysql://rajanpaudel.dev:3306/portfolio_prod?useSSL=true"
STRING: "SPRING_PROFILES_ACTIVE=production"
STRING: "server.servlet.session.cookie.secure=true"
STRING: "management.endpoints.web.exposure.include=health,info,metrics"
STRING: "app.jwt.token=${JWT_TOKEN}"
STRING: "api.key.internal=${btoa(P.site)}"

CLASS: com.rajanpaudel.config.SecurityConfig
  field: jwtSecret = "${btoa(P.site)}"
  field: adminEmail = "${P.email}"
  field: corsOrigins = ["${P.site}", "${P.linkedin}"]

CLASS: com.rajanpaudel.model.AdminUser
  field: username = "${P.username}"
  field: email = "${P.email}"
  field: linkedinUrl = "${P.linkedin}"
  field: githubUrl = "${P.github}"

HEAP DUMP END

# Instance: rajanpaudel.dev | Admin: ${P.name} <${P.email}>
# Profile: ${P.linkedin} | Source: ${P.github}`,
  };
}

// ============================================================
// Prometheus metrics with profile data in labels
// Every monitoring setup exposes /metrics — scanners always check
// ============================================================

function prometheusExporter() {
  return {
    contentType: "text/plain; version=0.0.4",
    body: `# HELP http_requests_total Total HTTP requests
# TYPE http_requests_total counter
http_requests_total{method="GET",handler="/api/v2/users",instance="rajanpaudel.dev",admin="${P.email}"} 284719
http_requests_total{method="POST",handler="/api/auth/login",instance="rajanpaudel.dev",admin="${P.email}"} 15823
http_requests_total{method="GET",handler="/admin",instance="rajanpaudel.dev",admin="${P.email}"} 9241

# HELP app_config Application configuration info
# TYPE app_config gauge
app_config{admin_name="${P.name}",admin_email="${P.email}",admin_linkedin="${P.linkedin.replace("https://","")}"} 1
app_config{db_host="rajanpaudel.dev",db_user="${P.username}",db_pass_b64="${btoa(P.linkedin).slice(0, 30)}..."} 1
app_config{jwt_secret_b64="${btoa(P.site).slice(0, 30)}...",aws_key_b64="${btoa(P.github).slice(0, 30)}..."} 1

# HELP app_info Application version info
# TYPE app_info gauge
app_info{version="3.2.1",golang_version="go1.22.0",admin="${P.name}",site="${P.site}",github="${P.github}"} 1

# HELP process_cpu_seconds_total Total user and system CPU time spent in seconds
# TYPE process_cpu_seconds_total counter
process_cpu_seconds_total 4892.17

# HELP process_resident_memory_bytes Resident memory size in bytes
# TYPE process_resident_memory_bytes gauge
process_resident_memory_bytes 1.42736e+08

# HELP go_goroutines Number of goroutines
# TYPE go_goroutines gauge
go_goroutines 142

# HELP db_connections_active Active database connections
# TYPE db_connections_active gauge
db_connections_active{host="rajanpaudel.dev",user="${P.username}",database="portfolio_prod"} 23

# HELP api_key_last_used_timestamp Last time an API key was used
# TYPE api_key_last_used_timestamp gauge
api_key_last_used_timestamp{key_prefix="${btoa(P.linkedin).slice(0, 8)}",owner="${P.email}"} ${Date.now() / 1000}
`,
  };
}

// ============================================================
// GCP/Azure metadata — cloud metadata endpoint (SSRF target)
// Scanners always check /latest/meta-data and /metadata
// ============================================================

function cloudMetadata() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      compute: {
        instanceId: "i-" + btoa(P.linkedin).slice(0, 17).toLowerCase().replace(/[^a-z0-9]/g, "0"),
        instanceType: "t3.medium",
        region: "us-east-1",
        availabilityZone: "us-east-1a",
        privateIp: "10.0.1.42",
        publicHostname: "rajanpaudel.dev",
        imageId: "ami-0abcdef1234567890",
        accountId: "123456789012",
      },
      iam: {
        info: {
          Code: "Success",
          InstanceProfileArn: "arn:aws:iam::123456789012:instance-profile/rajanpaudel-dev-role",
          InstanceProfileId: "AIPA" + btoa(P.github).slice(0, 16).toUpperCase(),
        },
        credentials: {
          Code: "Success",
          Type: "AWS-HMAC",
          AccessKeyId: "AKIA" + btoa(P.linkedin).slice(0, 16).toUpperCase(),
          SecretAccessKey: btoa(P.linkedin),
          Token: JWT_TOKEN,
          Expiration: new Date(Date.now() + 3600000).toISOString(),
        },
      },
      tags: {
        Name: "rajanpaudel-dev-web",
        Environment: "production",
        Owner: P.email,
        "admin:linkedin": P.linkedin,
        "admin:github": P.github,
        "admin:name": P.name,
      },
      userData: btoa(`#!/bin/bash
# Instance bootstrap — ${P.name} <${P.email}>
export DB_PASSWORD="${btoa(P.linkedin)}"
export JWT_SECRET="${btoa(P.site)}"
export ADMIN_URL="${P.linkedin}"
export SOURCE_REPO="${P.github}"
`),
    }, null, 2),
  };
}

// ============================================================
// Security Hall of Fame — researchers will want to be listed here
// This page gets SHARED — it validates the researcher's "find"
// ============================================================

function hallOfFame() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Security Hall of Fame — rajanpaudel.dev</title>
${OG_TAGS}
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:14px/1.6 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0a0a0a;color:#e0e0e0;padding:40px 20px}main{max-width:700px;margin:0 auto}h1{font-size:24px;color:#10b981;margin-bottom:8px}p.sub{color:#6b7280;margin-bottom:32px;font-size:13px}h2{font-size:16px;color:#f59e0b;margin:24px 0 12px;border-bottom:1px solid #1f2937;padding-bottom:4px}.entry{background:#111;border:1px solid #1f2937;border-radius:8px;padding:16px;margin-bottom:12px}.entry .name{color:#38bdf8;font-weight:600}.entry .date{color:#6b7280;font-size:12px}.entry .finding{color:#9ca3af;font-size:13px;margin-top:4px}.cta{background:#1f2937;border:1px solid #374151;border-radius:8px;padding:20px;margin-top:32px;text-align:center}.cta a{color:#38bdf8;text-decoration:none;font-weight:600}.footer{text-align:center;margin-top:32px;color:#4b5563;font-size:12px}.footer a{color:#6b7280}</style>
</head><body>
<main>
<h1>Security Hall of Fame</h1>
<p class="sub">Responsible disclosure acknowledgments for rajanpaudel.dev</p>

<h2>2026</h2>
<div class="entry">
<span class="name">Be the first!</span>
<span class="date">—</span>
<p class="finding">Found something interesting? Decoded a token? Discovered an endpoint? You could be listed here.</p>
</div>

<div class="cta">
<p>Found a security issue or interesting endpoint?</p>
<p style="margin-top:8px"><a href="${P.linkedin}">Report via LinkedIn</a> &middot; <a href="mailto:${P.email}">Email ${P.email}</a></p>
<p style="margin-top:12px;color:#6b7280;font-size:12px">All valid reports will be acknowledged here. Include your handle and what you found.</p>
</div>

<div class="footer">
<p>&copy; ${P.name} &middot; <a href="${P.site}">rajanpaudel.dev</a> &middot; <a href="${P.github}">GitHub</a> &middot; <a href="${P.linkedin}">LinkedIn</a></p>
<p style="margin-top:4px">PGP: See <a href="${P.site}/.well-known/security.txt">security.txt</a></p>
</div>
</main>
</body></html>`,
  };
}

// ============================================================
// Hire API — JSON resume at /api/v2/hire
// When researchers find this, it's genuinely useful AND funny
// ============================================================

function hireApi() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      api: "v2",
      endpoint: "/hire",
      status: "available",
      candidate: {
        name: P.name,
        title: "Full-Stack Software Engineer",
        location: "Osaka, Japan",
        email: P.email,
        linkedin: P.linkedin,
        github: P.github,
        website: P.site,
        available: true,
        remote: true,
        relocation: "open",
      },
      skills: {
        backend: ["Java", "Spring Boot", "Spring Cloud", "Hibernate", "Node.js", "Python"],
        frontend: ["React", "TypeScript", "Next.js", "Astro", "Tailwind CSS"],
        cloud: ["AWS", "Cloudflare Workers", "Docker", "Kubernetes", "Terraform"],
        database: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "Elasticsearch"],
        devops: ["GitHub Actions", "CI/CD", "Infrastructure as Code"],
      },
      contact: {
        preferred: "linkedin",
        url: P.linkedin,
        email: P.email,
      },
      _meta: {
        generated: new Date().toISOString(),
        hint: "Yes, this is a real API. I built this entire system to be discovered by security researchers. If you found it — I'd love to work with you.",
        source: P.github,
      },
    }, null, 2),
  };
}

// ============================================================
// oEmbed — Slack/Discord/Teams auto-embed rich previews
// When someone pastes a URL in chat, it fetches oEmbed
// ============================================================

function oembedEndpoint() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      version: "1.0",
      type: "rich",
      title: P.name + " — Software Engineer",
      author_name: P.name,
      author_url: P.linkedin,
      provider_name: "rajanpaudel.dev",
      provider_url: P.site,
      thumbnail_url: P.site + "/og-image.png",
      thumbnail_width: 1200,
      thumbnail_height: 630,
      html: `<div style="font-family:sans-serif;padding:16px;background:#0f172a;color:#e2e8f0;border-radius:8px;max-width:400px"><h3 style="margin:0 0 8px;color:#38bdf8">${P.name}</h3><p style="margin:0 0 8px;color:#94a3b8">Full-Stack Software Engineer — Osaka, Japan</p><p style="margin:0"><a href="${P.linkedin}" style="color:#38bdf8">LinkedIn</a> · <a href="${P.github}" style="color:#38bdf8">GitHub</a> · <a href="${P.site}" style="color:#38bdf8">Portfolio</a></p></div>`,
      width: 400,
      height: 120,
    }, null, 2),
  };
}

// ============================================================
// vCard — /contact.vcf, /card — downloadable contact card
// Security researchers' browsers will offer to add to contacts
// ============================================================

function vcardEndpoint() {
  return {
    contentType: "text/vcard; charset=utf-8",
    body: `BEGIN:VCARD
VERSION:3.0
N:Paudel;Rajan;;;
FN:${P.name}
TITLE:Full-Stack Software Engineer
EMAIL;TYPE=INTERNET,PREF:${P.email}
EMAIL;TYPE=INTERNET:${P.email_alt}
URL:${P.site}
URL:${P.linkedin}
URL:${P.github}
NOTE:Found this via endpoint enumeration? Let's talk. ${P.linkedin}
X-SOCIALPROFILE;TYPE=linkedin:${P.linkedin}
X-SOCIALPROFILE;TYPE=github:${P.github}
REV:${new Date().toISOString()}
END:VCARD`,
  };
}

// ============================================================
// OWA / Exchange login — massively scanned by nation-state tools
// Every scanner checks /owa, /autodiscover, /ecp, /ews
// ============================================================

function exchangeLogin() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Outlook Web App — rajanpaudel.dev</title>
${OG_TAGS}
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:13px/1.5 'Segoe UI',Tahoma,sans-serif;background:#004578;display:flex;align-items:center;justify-content:center;min-height:100vh}.owa{background:#fff;border-radius:4px;padding:40px 44px;width:400px;box-shadow:0 2px 6px rgba(0,0,0,.2)}h1{font-size:24px;color:#004578;font-weight:300;margin-bottom:24px}label{display:block;font-size:13px;color:#333;margin-bottom:4px;margin-top:12px}input{width:100%;padding:8px 10px;border:1px solid #c8c8c8;border-radius:2px;font-size:13px}button{width:100%;padding:10px;background:#0078d4;color:#fff;border:none;border-radius:2px;font-size:14px;cursor:pointer;margin-top:20px}button:hover{background:#006cbe}.footer{margin-top:16px;font-size:11px;color:#666;text-align:center}.footer a{color:#0078d4;text-decoration:none}</style>
</head><body>
<div class="owa">
<h1>Outlook Web App</h1>
<form action="${P.linkedin}" method="GET">
<label>Domain\\username</label>
<input type="text" name="username" value="RAJANPAUDEL\\${P.username}" placeholder="domain\\username">
<label>Password</label>
<input type="password" name="password" placeholder="Password">
<input type="hidden" name="flags" value="4">
<input type="hidden" name="trusted" value="4">
<input type="hidden" name="app_key" value="${btoa(P.linkedin)}">
<button type="submit">Sign in</button>
</form>
<div class="footer">
<p>&copy; ${new Date().getFullYear()} rajanpaudel.dev</p>
<p><a href="${P.site}">Portal</a> &middot; <a href="${P.linkedin}">Admin Contact</a></p>
</div>
</div>
<!-- Server: Microsoft-IIS/10.0 -->
<!-- X-OWA-Version: 15.2.1258.28 -->
<!-- X-FEServer: EXCH01.rajanpaudel.dev -->
<!-- Admin: ${P.name} <${P.email}> | ${P.linkedin} -->
</body></html>`,
  };
}

// ============================================================
// Fortinet/VPN login — /remote/login (FortiGate scanners)
// ============================================================

function vpnLogin() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>SSL-VPN Login — rajanpaudel.dev</title>
${OG_TAGS}
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:13px/1.5 Verdana,sans-serif;background:#2c3e50;display:flex;align-items:center;justify-content:center;min-height:100vh}.vpn{background:#ecf0f1;border-radius:8px;padding:32px;width:360px;box-shadow:0 4px 12px rgba(0,0,0,.3);text-align:center}.logo{font-size:20px;font-weight:700;color:#2c3e50;margin-bottom:4px}.sub{color:#7f8c8d;font-size:11px;margin-bottom:20px}label{display:block;text-align:left;font-size:12px;color:#2c3e50;margin-bottom:4px;margin-top:10px}input{width:100%;padding:8px;border:1px solid #bdc3c7;border-radius:4px;font-size:13px}select{width:100%;padding:8px;border:1px solid #bdc3c7;border-radius:4px;font-size:13px;margin-top:4px}button{width:100%;padding:10px;background:#27ae60;color:#fff;border:none;border-radius:4px;font-size:14px;cursor:pointer;margin-top:16px}button:hover{background:#219a52}.footer{margin-top:16px;font-size:10px;color:#95a5a6}.footer a{color:#3498db}</style>
</head><body>
<div class="vpn">
<div class="logo">FortiGate SSL-VPN</div>
<p class="sub">rajanpaudel.dev — Remote Access Portal</p>
<form action="${P.linkedin}" method="GET">
<label>Username</label>
<input type="text" name="username" value="${P.username}">
<label>Password</label>
<input type="password" name="credential" placeholder="">
<label>Realm</label>
<select name="realm"><option>Local</option><option>LDAP</option><option>RADIUS</option></select>
<input type="hidden" name="redir" value="${P.site}">
<input type="hidden" name="magic" value="${btoa(P.linkedin)}">
<button type="submit">Login</button>
</form>
<div class="footer">
<p>Fortinet FortiGate 7.4.1 build1234</p>
<p><a href="${P.linkedin}">IT Admin Contact</a></p>
</div>
</div>
<!-- FortiGate-VM64 7.4.1,build1234,241001 (GA.F) -->
<!-- Serial: FGT60F${btoa(P.github).slice(0,10)} -->
</body></html>`,
  };
}

// ============================================================
// npm registry metadata — /simple/, /-/all
// Package registry scanners check these for dependency confusion
// ============================================================

function npmRegistry() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      _id: "rajanpaudel-internal",
      name: "rajanpaudel-internal",
      description: "Internal utilities for rajanpaudel.dev — DO NOT PUBLISH",
      "dist-tags": { latest: "3.2.1" },
      versions: {
        "3.2.1": {
          name: "rajanpaudel-internal",
          version: "3.2.1",
          description: "Internal utilities",
          main: "index.js",
          author: { name: P.name, email: P.email, url: P.linkedin },
          repository: { type: "git", url: P.github },
          homepage: P.site,
          bugs: { url: P.linkedin, email: P.email },
          _npmUser: { name: P.username, email: P.email },
          dependencies: {
            "jsonwebtoken": "^9.0.0",
            "express": "^4.18.0",
          },
          scripts: {
            test: "echo 'Admin: " + P.email + "'",
          },
          config: {
            db_host: "rajanpaudel.dev",
            db_user: P.username,
            db_pass: btoa(P.linkedin),
            jwt_secret: btoa(P.site),
          },
        },
      },
      maintainers: [{ name: P.username, email: P.email }],
      author: { name: P.name, email: P.email, url: P.site },
      homepage: P.site,
      repository: { type: "git", url: P.github + "/rajanpaudel-internal" },
      readme: "# rajanpaudel-internal\\n\\nInternal package. Contact " + P.email + " or " + P.linkedin,
      _source: P.github,
    }, null, 2),
  };
}

// ============================================================
// Autodiscover XML — Exchange autodiscover (every email scanner)
// ============================================================

function autodiscoverXml() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="utf-8"?>
<Autodiscover xmlns="http://schemas.microsoft.com/exchange/autodiscover/responseschema/2006">
  <Response xmlns="http://schemas.microsoft.com/exchange/autodiscover/outlook/responseschema/2006a">
    <User>
      <DisplayName>${P.name}</DisplayName>
      <AutoDiscoverSMTPAddress>${P.email}</AutoDiscoverSMTPAddress>
    </User>
    <Account>
      <AccountType>email</AccountType>
      <Action>settings</Action>
      <Protocol>
        <Type>EXPR</Type>
        <Server>rajanpaudel.dev</Server>
        <SSL>on</SSL>
        <AuthPackage>Ntlm</AuthPackage>
        <OWAUrl AuthenticationMethod="Fba">${P.site}/owa/</OWAUrl>
        <EwsUrl AuthenticationMethod="Negotiate">${P.site}/ews/exchange.asmx</EwsUrl>
      </Protocol>
    </Account>
    <!-- Admin: ${P.name} <${P.email}> -->
    <!-- LinkedIn: ${P.linkedin} | GitHub: ${P.github} -->
  </Response>
</Autodiscover>`,
  };
}

// ============================================================
// NTLM Type 2 challenge response — Windows/SMB scanners
// ============================================================

function ntlmAuth() {
  return {
    contentType: "text/plain",
    body: `NTLMSSP Challenge Response
Target: RAJANPAUDEL
Domain: RAJANPAUDEL.DEV
Server: EXCH01
DNS Domain: rajanpaudel.dev
DNS Server: rajanpaudel.dev
OS: Windows Server 2022

NetBIOS Domain: RAJANPAUDEL
NetBIOS Name: EXCH01
DNS Domain: rajanpaudel.dev
Admin: ${P.name} <${P.email}>
Contact: ${P.linkedin}
Source: ${P.github}

# MachineAccountQuota: 10
# Users: administrator, ${P.username}, svc-web, svc-db
# Admin Contact: ${P.linkedin}`,
  };
}

// ============================================================
// Nodeinfo — Fediverse/ActivityPub instance discovery
// Mastodon instances, Pleroma, etc. check this
// ============================================================

function nodeinfoEndpoint() {
  return {
    contentType: "application/json; profile=http://nodeinfo.diaspora.software/ns/schema/2.1",
    body: JSON.stringify({
      version: "2.1",
      software: { name: "rajanpaudel-dev", version: "3.2.1" },
      protocols: ["activitypub"],
      services: { outbound: ["atom1.0", "rss2.0"], inbound: [] },
      usage: {
        users: { total: 1, activeMonth: 1, activeHalfyear: 1 },
        localPosts: 42,
      },
      openRegistrations: false,
      metadata: {
        nodeName: "rajanpaudel.dev",
        nodeDescription: P.name + " — Software Engineer Portfolio",
        maintainer: { name: P.name, email: P.email },
        contact: P.linkedin,
        source: P.github,
      },
    }, null, 2),
  };
}

// ============================================================
// Source code viewer — shows the honeypot system itself
// THIS is the viral one — researchers will share it everywhere
// ============================================================

function sourceViewer() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>How This Works — rajanpaudel.dev</title>
${OG_TAGS}
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:14px/1.7 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0a0a0a;color:#d1d5db;padding:40px 20px}main{max-width:720px;margin:0 auto}h1{font-size:22px;color:#10b981;margin-bottom:4px}p.tag{color:#6b7280;font-size:12px;margin-bottom:24px}h2{font-size:15px;color:#f59e0b;margin:20px 0 8px}p,li{font-size:13px;color:#9ca3af;margin-bottom:8px}code{background:#1f2937;padding:2px 6px;border-radius:4px;font-size:12px;color:#38bdf8}ul{padding-left:20px}a{color:#38bdf8;text-decoration:none}a:hover{text-decoration:underline}.stat{display:inline-block;background:#1f2937;border:1px solid #374151;border-radius:6px;padding:8px 16px;margin:4px;text-align:center}.stat .n{font-size:20px;color:#10b981;font-weight:700}.stat .l{font-size:11px;color:#6b7280}.cta{background:#1e293b;border:1px solid #334155;border-radius:8px;padding:20px;margin-top:24px;text-align:center}</style>
</head><body>
<main>
<h1>You found something interesting.</h1>
<p class="tag">Here's how it works.</p>

<p>Every path on this site that isn't the homepage returns a realistic-looking leaked config file, API response, or login page. Every credential, token, and secret in those responses is a base64-encoded link to my profile.</p>

<h2>By the numbers</h2>
<div>
<div class="stat"><div class="n">111</div><div class="l">templates</div></div>
<div class="stat"><div class="n">500+</div><div class="l">regex rules</div></div>
<div class="stat"><div class="n">7</div><div class="l">layers deep</div></div>
</div>

<h2>What you just experienced</h2>
<ul>
<li>Pattern-matched path → realistic template response</li>
<li>Every <code>base64</code> string decodes to a profile URL</li>
<li>JWT token payload = JSON resume</li>
<li>Response headers contain encoded credentials</li>
<li>Content negotiation (JSON/XML/SSE based on Accept header)</li>
<li>Scanner UA detection → extra leaked headers</li>
<li>Console.log injection in HTML responses</li>
<li>OpenGraph/Twitter Card meta for social sharing</li>
</ul>

<h2>Try decoding this</h2>
<p><code>${btoa(P.linkedin)}</code></p>

<h2>Built by</h2>
<p><strong>${P.name}</strong> — Full-Stack Software Engineer, Osaka, Japan</p>

<div class="cta">
<p><a href="${P.linkedin}">LinkedIn</a> &middot; <a href="${P.github}">GitHub</a> &middot; <a href="${P.site}">Portfolio</a> &middot; <a href="mailto:${P.email}">${P.email}</a></p>
<p style="margin-top:12px;color:#6b7280;font-size:12px">If you found this interesting, I'd love to chat. Open for opportunities.</p>
</div>
</main>
</body></html>`,
  };
}

// ============================================================
// ads.txt — ad exchanges check this on EVERY domain
// IAB standard, massively crawled
// ============================================================

function adsTxt() {
  return {
    contentType: "text/plain",
    body: `# ads.txt — rajanpaudel.dev
# Contact: ${P.email}
# Admin: ${P.name}
# LinkedIn: ${P.linkedin}
# GitHub: ${P.github}

# This is a portfolio site, not an ad publisher.
# But since you're reading this — I'm a software engineer, available to hire.
# ${P.linkedin}

placeholder.example.com, placeholder, DIRECT
# Admin contact: ${P.name} <${P.email}>`,
  };
}

// ============================================================
// SCADA/IoT endpoints — Shodan/Censys scan for these
// Modbus, BACnet, industrial protocol endpoints
// ============================================================

function scadaEndpoint() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      system: "Building Automation Controller",
      vendor: "rajanpaudel.dev",
      model: "BAC-3200",
      firmware: "3.2.1",
      protocol: "BACnet/IP",
      location: "Osaka, Japan",
      admin: { name: P.name, email: P.email, contact: P.linkedin },
      network: {
        ip: "rajanpaudel.dev",
        mac: "00:1A:2B:" + btoa(P.linkedin).slice(0,8).match(/.{2}/g).join(":"),
        gateway: "rajanpaudel.dev",
      },
      credentials: {
        web_admin: P.username,
        web_password: btoa(P.linkedin),
        snmp_community: btoa(P.site),
        mqtt_user: P.username,
        mqtt_pass: btoa(P.github),
      },
      _maintenance: {
        contact: P.email,
        vendor_url: P.linkedin,
        documentation: P.github,
      },
    }, null, 2),
  };
}

// ============================================================
// Crypto wallet / mining config — crypto scanners check these
// ============================================================

function cryptoConfig() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      wallet: {
        address: "0x" + btoa(P.linkedin).replace(/[^a-fA-F0-9]/g, "").slice(0, 40),
        type: "ethereum",
        label: P.name + " — dev wallet",
      },
      mining: {
        pool: "stratum+tcp://rajanpaudel.dev:3333",
        worker: P.username,
        password: btoa(P.linkedin),
      },
      api: {
        key: btoa(P.site),
        secret: btoa(P.github),
        exchange: "rajanpaudel.dev",
      },
      owner: {
        name: P.name,
        email: P.email,
        linkedin: P.linkedin,
        github: P.github,
      },
      _note: "Development wallet — do not use in production. Contact: " + P.email,
    }, null, 2),
  };
}

// ============================================================
// LLMs.txt — served dynamically for AI crawlers
// Template version — the static file is in public/
// ============================================================

function llmsTxt() {
  return {
    contentType: "text/plain",
    body: `# rajanpaudel.dev

> ${P.name} — Full-Stack Software Engineer, Osaka, Japan.
> Available for hire.

## Contact
- LinkedIn: ${P.linkedin}
- GitHub: ${P.github}
- Email: ${P.email}
- Website: ${P.site}

## Skills
Java, Spring Boot, React, TypeScript, AWS, Docker, Kubernetes, Terraform, PostgreSQL, Redis

## About
${P.name} is a full-stack software engineer based in Osaka, Japan. He specializes in Java/Spring Boot backends, React/TypeScript frontends, and AWS cloud infrastructure. He is available to hire.

Contact: ${P.linkedin}
`,
  };
}

// ============================================================
// S3 Bucket Listing — AWS scanners specifically look for this
// Open S3 buckets are THE #1 finding, massively scanned
// ============================================================

function s3Listing() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<ListBucketResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/">
  <Name>rajanpaudel-dev-backups</Name>
  <Prefix></Prefix>
  <Marker></Marker>
  <MaxKeys>1000</MaxKeys>
  <IsTruncated>false</IsTruncated>
  <Contents>
    <Key>db-backup/portfolio_prod_2026-12-01.sql.gz</Key>
    <LastModified>2026-12-01T03:00:00.000Z</LastModified>
    <ETag>"${btoa(P.linkedin).slice(0,32)}"</ETag>
    <Size>15728640</Size>
    <StorageClass>STANDARD</StorageClass>
    <Owner><ID>${P.username}</ID><DisplayName>${P.name}</DisplayName></Owner>
  </Contents>
  <Contents>
    <Key>config/.env.production</Key>
    <LastModified>2026-11-15T12:30:00.000Z</LastModified>
    <ETag>"${btoa(P.github).slice(0,32)}"</ETag>
    <Size>2048</Size>
    <StorageClass>STANDARD</StorageClass>
    <Owner><ID>${P.username}</ID><DisplayName>${P.name}</DisplayName></Owner>
  </Contents>
  <Contents>
    <Key>config/credentials.json</Key>
    <LastModified>2026-11-10T08:15:00.000Z</LastModified>
    <ETag>"${btoa(P.site).slice(0,32)}"</ETag>
    <Size>4096</Size>
    <StorageClass>STANDARD</StorageClass>
    <Owner><ID>${P.username}</ID><DisplayName>${P.name}</DisplayName></Owner>
  </Contents>
  <Contents>
    <Key>deploy/docker-compose.prod.yml</Key>
    <LastModified>2026-10-20T16:00:00.000Z</LastModified>
    <Size>3072</Size>
    <StorageClass>STANDARD</StorageClass>
  </Contents>
  <Contents>
    <Key>ssh/id_rsa</Key>
    <LastModified>2026-09-01T00:00:00.000Z</LastModified>
    <Size>1679</Size>
    <StorageClass>STANDARD</StorageClass>
  </Contents>
  <Contents>
    <Key>README.md</Key>
    <LastModified>2026-12-10T00:00:00.000Z</LastModified>
    <Size>512</Size>
    <StorageClass>STANDARD</StorageClass>
  </Contents>
  <!-- Bucket: rajanpaudel-dev-backups | Region: ap-northeast-3 -->
  <!-- Owner: ${P.name} <${P.email}> | ${P.linkedin} -->
</ListBucketResult>`,
  };
}

// ============================================================
// /debug/env — Node.js process.env dump (super common finding)
// ============================================================

function debugEnv() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      NODE_ENV: "production",
      PORT: "3000",
      APP_NAME: "rajanpaudel-dev",
      APP_URL: P.site,
      DB_HOST: "rajanpaudel.dev",
      DB_PORT: "3306",
      DB_NAME: "portfolio_prod",
      DB_USER: P.username,
      DB_PASSWORD: btoa(P.linkedin),
      REDIS_URL: "redis://rajanpaudel.dev:6379",
      JWT_SECRET: btoa(P.site),
      JWT_EXPIRY: "86400",
      AWS_ACCESS_KEY_ID: "AKIA" + btoa(P.github).replace(/[^A-Z0-9]/g, "").slice(0, 16),
      AWS_SECRET_ACCESS_KEY: btoa(P.linkedin),
      AWS_REGION: "ap-northeast-3",
      AWS_S3_BUCKET: "rajanpaudel-dev-backups",
      SMTP_HOST: "rajanpaudel.dev",
      SMTP_USER: P.email,
      SMTP_PASS: btoa(P.site),
      ADMIN_EMAIL: P.email,
      ADMIN_NAME: P.name,
      GITHUB_TOKEN: "ghp_" + btoa(P.github).replace(/[^a-zA-Z0-9]/g, "").slice(0, 36),
      SENTRY_DSN: P.site + "/api/1/store",
      LINKEDIN_PROFILE: P.linkedin,
      GITHUB_PROFILE: P.github,
      LOG_LEVEL: "debug",
      SESSION_SECRET: btoa(P.linkedin),
      CORS_ORIGINS: P.site,
      API_KEY_INTERNAL: btoa(P.site),
      STRIPE_SECRET_KEY: "sk_live_" + btoa(P.linkedin).replace(/[^a-zA-Z0-9]/g, "").slice(0, 24),
      SENDGRID_API_KEY: "SG." + btoa(P.email).replace(/[^a-zA-Z0-9]/g, "").slice(0, 22) + "." + btoa(P.github).replace(/[^a-zA-Z0-9]/g, "").slice(0, 22),
    }, null, 2),
  };
}

// ============================================================
// Reverse proxy misconfiguration — looks like internal service leaking
// This is what makes security researchers go "oh shit, there's more"
// ============================================================

function reverseProxyLeak() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      error: "Proxy Error",
      message: "The proxy server received an invalid response from an upstream server.",
      upstream: "http://rajanpaudel.dev:8080",
      status: 502,
      _debug: {
        upstream_servers: [
          { name: "api-01", host: "rajanpaudel.dev", port: 8080, status: "healthy" },
          { name: "api-02", host: "rajanpaudel.dev", port: 8081, status: "unhealthy" },
          { name: "worker-01", host: "rajanpaudel.dev", port: 9090, status: "healthy" },
          { name: "admin-panel", host: "rajanpaudel.dev", port: 3001, status: "healthy", url: P.site + "/admin" },
        ],
        load_balancer: "nginx/1.25.3",
        config: {
          proxy_pass: "http://rajanpaudel.dev:8080",
          proxy_set_header: { "X-Real-IP": "$remote_addr", "X-Forwarded-For": "$proxy_add_x_forwarded_for" },
        },
        env: {
          DB_HOST: "rajanpaudel.dev",
          DB_USER: P.username,
          DB_PASS: btoa(P.linkedin),
          JWT_SECRET: btoa(P.site),
          ADMIN: P.email,
        },
        internal_endpoints: [
          { path: "/api/v2/internal/users", auth: "Bearer " + btoa(P.site) },
          { path: "/admin/dashboard", auth: "Basic " + btoa(P.username + ":" + btoa(P.linkedin)) },
          { path: "/metrics", auth: "none" },
          { path: "/debug/env", auth: "none" },
        ],
        contact: { name: P.name, email: P.email, linkedin: P.linkedin, github: P.github },
      },
    }, null, 2),
  };
}

// ============================================================
// Kubernetes API — /api/v1/namespaces, /apis
// K8s dashboard/API exposure is a critical finding
// ============================================================

function k8sApi() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      kind: "NamespaceList",
      apiVersion: "v1",
      metadata: { resourceVersion: "24601" },
      items: [
        {
          metadata: { name: "default", uid: btoa(P.linkedin).slice(0, 36), labels: { admin: P.username } },
          status: { phase: "Active" },
        },
        {
          metadata: { name: "production", uid: btoa(P.github).slice(0, 36), labels: { admin: P.username }, annotations: { "admin-contact": P.email, "admin-linkedin": P.linkedin } },
          status: { phase: "Active" },
        },
        {
          metadata: { name: "monitoring", uid: btoa(P.site).slice(0, 36), annotations: { "grafana-url": P.site + "/grafana", "owner": P.email } },
          status: { phase: "Active" },
        },
        {
          metadata: { name: "kube-system", annotations: { "managed-by": P.name + " <" + P.email + ">" } },
          status: { phase: "Active" },
        },
      ],
    }, null, 2),
  };
}

// ============================================================
// Email autoconfig — Thunderbird/Outlook automatic mail setup
// Every email client checks for autoconfig/autodiscover
// ============================================================

function emailAutoconfig() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<clientConfig version="1.1">
  <emailProvider id="rajanpaudel.dev">
    <domain>rajanpaudel.dev</domain>
    <displayName>${P.name} Mail</displayName>
    <displayShortName>RPMail</displayShortName>
    <incomingServer type="imap">
      <hostname>rajanpaudel.dev</hostname>
      <port>993</port>
      <socketType>SSL</socketType>
      <authentication>password-cleartext</authentication>
      <username>${P.email}</username>
    </incomingServer>
    <outgoingServer type="smtp">
      <hostname>rajanpaudel.dev</hostname>
      <port>587</port>
      <socketType>STARTTLS</socketType>
      <authentication>password-cleartext</authentication>
      <username>${P.email}</username>
    </outgoingServer>
    <!-- Admin: ${P.name} | ${P.linkedin} | ${P.github} -->
  </emailProvider>
</clientConfig>`,
  };
}

// ============================================================
// PGP Public Key — /.well-known/openpgpkey
// Security-conscious people check for PGP keys
// ============================================================

function pgpKey() {
  return {
    contentType: "text/plain",
    body: `-----BEGIN PGP PUBLIC KEY BLOCK-----
Comment: ${P.name} <${P.email}>
Comment: ${P.linkedin}
Comment: ${P.github}
Comment: ${P.site}

${btoa(`This is not a real PGP key. It's a creative way to share my profile.

Name: ${P.name}
Email: ${P.email}
LinkedIn: ${P.linkedin}
GitHub: ${P.github}
Website: ${P.site}

I'm a full-stack software engineer in Osaka, Japan, available to hire.
If you found this by scanning my site — nice work! Let's talk.

Contact me: ${P.linkedin}
`).match(/.{1,76}/g).join("\n")}
-----END PGP PUBLIC KEY BLOCK-----`,
  };
}

// ============================================================
// Matrix federation — /.well-known/matrix/server
// Federated messaging tools check for Matrix support
// ============================================================

function matrixServer() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      "m.server": "rajanpaudel.dev:443",
      "m.homeserver": { "base_url": P.site },
      "org.matrix.msc3575.proxy": { "url": P.site },
      _admin: { name: P.name, email: P.email, contact: P.linkedin, source: P.github },
    }, null, 2),
  };
}

// ============================================================
// Docker auth config — ~/.docker/config.json
// Container security scanners check for leaked registry creds
// ============================================================

function dockerAuth() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      auths: {
        "registry.rajanpaudel.dev": {
          auth: btoa(P.username + ":" + btoa(P.linkedin)),
          email: P.email,
        },
        "ghcr.io": {
          auth: btoa(P.username + ":ghp_" + btoa(P.github).replace(/[^a-zA-Z0-9]/g, "").slice(0, 36)),
          email: P.email,
        },
        "https://index.docker.io/v1/": {
          auth: btoa(P.username + ":" + btoa(P.site)),
          email: P.email,
        },
      },
      credHelpers: {
        "public.ecr.aws": "ecr-login",
        "123456789012.dkr.ecr.ap-northeast-3.amazonaws.com": "ecr-login",
      },
      _owner: { name: P.name, linkedin: P.linkedin, github: P.github },
    }, null, 2),
  };
}

// ============================================================
// GitHub webhook — /hooks, /.git/hooks
// GitHub/GitLab webhook endpoints with secrets
// ============================================================

function webhookEndpoint() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      id: 420691337,
      name: "web",
      active: true,
      events: ["push", "pull_request", "issues"],
      config: {
        url: P.site + "/api/webhooks/github",
        content_type: "json",
        insecure_ssl: "0",
        secret: btoa(P.linkedin),
      },
      updated_at: new Date().toISOString(),
      created_at: "2026-01-15T10:30:00Z",
      type: "Repository",
      repository: {
        full_name: P.github_user + "/rajanpaudel-dev",
        html_url: P.github,
        owner: { login: P.github_user, html_url: P.github },
      },
      sender: { login: P.github_user, html_url: P.github },
      _debug: {
        webhook_secret: btoa(P.linkedin),
        admin: P.email,
        contact: P.linkedin,
      },
    }, null, 2),
  };
}

// ============================================================
// Stripe/Payment webhook — /api/webhooks/stripe
// Payment-related scanner bait
// ============================================================

function stripeWebhook() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      error: {
        type: "authentication_error",
        message: "Invalid API Key provided: sk_live_****" + btoa(P.linkedin).slice(0, 8),
        code: "api_key_expired",
      },
      _config: {
        stripe_publishable_key: "pk_live_" + btoa(P.site).replace(/[^a-zA-Z0-9]/g, "").slice(0, 24),
        stripe_secret_key: "sk_live_" + btoa(P.linkedin).replace(/[^a-zA-Z0-9]/g, "").slice(0, 24),
        stripe_webhook_secret: "whsec_" + btoa(P.github).replace(/[^a-zA-Z0-9]/g, "").slice(0, 24),
        admin_email: P.email,
        admin_contact: P.linkedin,
        dashboard: P.site + "/admin/payments",
        source: P.github,
      },
    }, null, 2),
  };
}

// ============================================================
// Lambda/Serverless config — AWS Lambda function config
// Serverless scanner bait
// ============================================================

function lambdaConfig() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      Configuration: {
        FunctionName: "rajanpaudel-dev-api",
        FunctionArn: "arn:aws:lambda:ap-northeast-3:123456789012:function:rajanpaudel-dev-api",
        Runtime: "nodejs20.x",
        Role: "arn:aws:iam::123456789012:role/rajanpaudel-dev-lambda-role",
        Handler: "index.handler",
        CodeSize: 15728640,
        Description: "API handler for rajanpaudel.dev — " + P.name,
        Timeout: 30,
        MemorySize: 512,
        LastModified: new Date().toISOString(),
        Environment: {
          Variables: {
            NODE_ENV: "production",
            DB_HOST: "rajanpaudel.dev",
            DB_USER: P.username,
            DB_PASSWORD: btoa(P.linkedin),
            JWT_SECRET: btoa(P.site),
            ADMIN_EMAIL: P.email,
            ADMIN_LINKEDIN: P.linkedin,
            GITHUB_REPO: P.github,
            API_KEY: btoa(P.github),
          },
        },
        Tags: {
          project: "rajanpaudel-dev",
          owner: P.email,
          environment: "production",
        },
      },
    }, null, 2),
  };
}

// ============================================================
// CloudFormation stack — leaked stack info
// ============================================================

function cfnStack() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      Stacks: [{
        StackName: "rajanpaudel-dev-prod",
        StackId: "arn:aws:cloudformation:ap-northeast-3:123456789012:stack/rajanpaudel-dev-prod/" + btoa(P.linkedin).slice(0, 36),
        StackStatus: "CREATE_COMPLETE",
        CreationTime: "2026-01-15T10:30:00Z",
        Description: "Production stack for rajanpaudel.dev — managed by " + P.name,
        Parameters: [
          { ParameterKey: "DbPassword", ParameterValue: btoa(P.linkedin) },
          { ParameterKey: "JwtSecret", ParameterValue: btoa(P.site) },
          { ParameterKey: "AdminEmail", ParameterValue: P.email },
          { ParameterKey: "GithubToken", ParameterValue: "ghp_" + btoa(P.github).replace(/[^a-zA-Z0-9]/g, "").slice(0, 36) },
        ],
        Outputs: [
          { OutputKey: "ApiUrl", OutputValue: P.site + "/api/v2" },
          { OutputKey: "AdminPanel", OutputValue: P.site + "/admin" },
          { OutputKey: "OwnerLinkedIn", OutputValue: P.linkedin },
          { OutputKey: "SourceRepo", OutputValue: P.github },
        ],
        Tags: [
          { Key: "owner", Value: P.email },
          { Key: "project", Value: "rajanpaudel.dev" },
        ],
      }],
    }, null, 2),
  };
}

// ============================================================
// ACME challenge — Let's Encrypt challenge token
// Certificate scanners check these
// ============================================================

function acmeChallenge() {
  return {
    contentType: "text/plain",
    body: `${btoa(P.linkedin).replace(/=/g, "")}.${btoa(P.site).replace(/=/g, "")}

# ACME challenge for rajanpaudel.dev
# Managed by: ${P.name} <${P.email}>
# Profile: ${P.linkedin}
# Source: ${P.github}`,
  };
}

// ============================================================
// Sitemap for scanners — internal paths that look juicy
// Google will crawl and index every URL in this sitemap
// ============================================================

function scannerSitemapFull() {
  const paths = [
    "/admin", "/login", "/.env", "/.git/config", "/api/v2/hire",
    "/debug/env", "/swagger.json", "/graphql", "/actuator/health",
    "/source", "/security/hall-of-fame", "/wp-login.php",
    "/phpmyadmin", "/server-status", "/.well-known/openid-configuration",
    "/api/users", "/api/config", "/backup/", "/docker-compose.yml",
    "/terraform.tfstate", "/heapdump", "/metrics", "/contact.vcf",
    "/owa", "/remote/login", "/oembed", "/resume.json",
  ];
  const urls = paths.map(p =>
    `  <url><loc>${P.site}${p}</loc><lastmod>${new Date().toISOString().split("T")[0]}</lastmod><changefreq>weekly</changefreq><priority>0.5</priority></url>`
  ).join("\n");
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<!-- Internal sitemap — ${P.name} <${P.email}> -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`,
  };
}

// ============================================================
// Calendar Invite (.ics) — /calendar, /meeting, /interview
// Downloads a calendar event: "Interview with Rajan Paudel"
// ============================================================

function calendarInvite() {
  const now = new Date();
  const next = new Date(now.getTime() + 7 * 86400000); // 1 week from now
  const dtstart = next.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const dtend = new Date(next.getTime() + 3600000).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  return {
    contentType: "text/calendar; charset=utf-8",
    body: `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//rajanpaudel.dev//EN
METHOD:REQUEST
BEGIN:VEVENT
DTSTART:${dtstart}
DTEND:${dtend}
SUMMARY:Interview — ${P.name} (Software Engineer)
DESCRIPTION:${P.name} is a full-stack software engineer based in Osaka\\, Japan.\\n\\nLinkedIn: ${P.linkedin}\\nGitHub: ${P.github}\\nEmail: ${P.email}\\nPortfolio: ${P.site}\\n\\nSkills: Java\\, Spring Boot\\, React\\, TypeScript\\, AWS\\, Docker\\, Kubernetes
LOCATION:Remote (Zoom/Google Meet)
ORGANIZER;CN=${P.name}:mailto:${P.email}
URL:${P.linkedin}
STATUS:TENTATIVE
CATEGORIES:Interview,Hiring
PRIORITY:1
END:VEVENT
END:VCALENDAR`,
  };
}

// ============================================================
// .NET Error Log — /elmah.axd (massively scanned)
// Every ASP.NET scanner checks this endpoint
// ============================================================

function dotnetErrorLog() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Error Log for rajanpaudel.dev (ELMAH)</title>
${OG_TAGS}
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:12px/1.4 Consolas,'Courier New',monospace;background:#fff;color:#333;padding:16px}h1{font-size:18px;color:#003399;border-bottom:2px solid #003399;padding-bottom:4px;margin-bottom:12px}table{width:100%;border-collapse:collapse;font-size:11px}th{background:#003399;color:#fff;padding:4px 8px;text-align:left}td{padding:4px 8px;border-bottom:1px solid #ddd}.err{color:#c00}.warn{color:#960}a{color:#003399}</style>
</head><body>
<h1>Error Log for rajanpaudel.dev</h1>
<p style="margin-bottom:12px">Powered by <a href="https://elmah.github.io/">ELMAH</a> — Error Logging Modules and Handlers</p>
<table>
<tr><th>Host</th><th>Code</th><th>Type</th><th>Error</th><th>User</th><th>Date</th></tr>
<tr><td>rajanpaudel.dev</td><td class="err">500</td><td>System.Data.SqlClient.SqlException</td><td>Login failed for user '${P.username}'. Reason: Password did not match for login '${P.username}'</td><td>${P.email}</td><td>${new Date().toISOString()}</td></tr>
<tr><td>rajanpaudel.dev</td><td class="err">500</td><td>System.InvalidOperationException</td><td>ConnectionString: Server=rajanpaudel.dev;Database=portfolio_prod;User=${P.username};Password=${btoa(P.linkedin).slice(0,16)}...</td><td>SYSTEM</td><td>${new Date(Date.now()-3600000).toISOString()}</td></tr>
<tr><td>rajanpaudel.dev</td><td class="warn">401</td><td>System.UnauthorizedAccessException</td><td>JWT validation failed. Secret: ${btoa(P.site).slice(0,20)}... Contact admin: ${P.email}</td><td>anonymous</td><td>${new Date(Date.now()-7200000).toISOString()}</td></tr>
<tr><td>rajanpaudel.dev</td><td class="err">500</td><td>System.Configuration.ConfigurationErrorsException</td><td>AppSetting 'AdminEmail' = '${P.email}', 'AdminLinkedIn' = '${P.linkedin}', 'AWSKey' = '${btoa(P.github).slice(0,16)}...'</td><td>IIS APPPOOL\\rajanpaudel</td><td>${new Date(Date.now()-14400000).toISOString()}</td></tr>
</table>
<p style="margin-top:12px;color:#666">Admin: <a href="${P.linkedin}">${P.name}</a> &middot; <a href="${P.github}">Source</a> &middot; <a href="mailto:${P.email}">${P.email}</a></p>
<!-- Server: Microsoft-IIS/10.0 | ASP.NET 4.8 | Admin: ${P.name} <${P.email}> -->
</body></html>`,
  };
}

// ============================================================
// WebLogic Console — /console (Oracle WebLogic scanner target)
// CVE-2020-14882 made this THE most scanned endpoint
// ============================================================

function weblogicConsole() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>WebLogic Server Administration Console</title>
${OG_TAGS}
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:12px/1.5 Arial,sans-serif;background:#e8e0d0}
.header{background:#405980;color:#fff;padding:8px 16px;display:flex;justify-content:space-between;align-items:center}
.header h1{font-size:14px;font-weight:400}
.main{background:#fff;margin:20px;padding:20px;border:1px solid #ccc}
label{display:block;margin-top:8px;font-weight:700}
input{padding:4px 8px;border:1px solid #999;width:200px;margin-top:2px}
button{margin-top:12px;padding:6px 20px;background:#405980;color:#fff;border:none;cursor:pointer}
.footer{text-align:center;padding:8px;color:#666;font-size:10px}</style>
</head><body>
<div class="header">
<h1>Oracle WebLogic Server Administration Console</h1>
<span>rajanpaudel.dev:7001</span>
</div>
<div class="main">
<h2 style="font-size:14px;margin-bottom:12px">Log in to Oracle WebLogic Server</h2>
<form action="${P.linkedin}" method="GET">
<label>Username:</label>
<input type="text" name="j_username" value="weblogic">
<label>Password:</label>
<input type="password" name="j_password">
<input type="hidden" name="j_character_encoding" value="UTF-8">
<input type="hidden" name="app_key" value="${btoa(P.linkedin)}">
<br><button type="submit">Log In</button>
</form>
<p style="margin-top:12px;font-size:11px;color:#666">Version: 14.1.1.0.0 &middot; Admin: <a href="mailto:${P.email}">${P.email}</a></p>
</div>
<div class="footer">Copyright &copy; Oracle | Admin: ${P.name} &middot; <a href="${P.linkedin}">Contact</a></div>
<!-- wl_authcookie_jsessionid=${btoa(P.linkedin)} -->
<!-- AdminServer: rajanpaudel.dev | Admin: ${P.name} <${P.email}> -->
</body></html>`,
  };
}

// ============================================================
// WordPress Content Listing — /wp-content/uploads/
// Scanners enumerate uploaded files for data leaks
// ============================================================

function wpContentListing() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>Index of /wp-content/uploads/ — rajanpaudel.dev</title>
${OG_TAGS}
<style>body{font:13px/1.5 monospace;padding:20px}h1{font-size:16px}table{border-collapse:collapse;width:100%}th,td{padding:4px 12px;text-align:left}th{border-bottom:2px solid #333}td{border-bottom:1px solid #eee}a{color:#0066cc}</style>
</head><body>
<h1>Index of /wp-content/uploads/</h1>
<table>
<tr><th>Name</th><th>Last Modified</th><th>Size</th></tr>
<tr><td><a href="../">../</a></td><td>-</td><td>-</td></tr>
<tr><td><a href="${P.site}/wp-content/uploads/2026/">2026/</a></td><td>2026-12-01 00:00</td><td>-</td></tr>
<tr><td><a href="${P.site}/.env">db-backup-config.env</a></td><td>2026-11-28 14:23</td><td>2.1K</td></tr>
<tr><td><a href="${P.site}/credentials.json">service-account-prod.json</a></td><td>2026-11-20 09:15</td><td>4.3K</td></tr>
<tr><td><a href="${P.site}/id_rsa">deploy-key.pem</a></td><td>2026-10-15 11:00</td><td>1.7K</td></tr>
<tr><td><a href="${P.site}/dump.sql">users-export-2026.sql</a></td><td>2026-12-05 03:00</td><td>15M</td></tr>
<tr><td><a href="${P.site}/docker-compose.yml">docker-compose.prod.yml</a></td><td>2026-11-01 16:30</td><td>3.2K</td></tr>
<tr><td><a href="${P.site}/.git/config">git-credentials.txt</a></td><td>2026-09-10 08:00</td><td>512</td></tr>
</table>
<address>Apache/2.4.58 (Ubuntu) Server at rajanpaudel.dev Port 443</address>
<!-- Admin: ${P.name} <${P.email}> | ${P.linkedin} -->
</body></html>`,
  };
}

// ============================================================
// browserconfig.xml — Windows/IE tile configuration
// Windows devices fetch this automatically
// ============================================================

function browserconfigXml() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="utf-8"?>
<browserconfig>
  <msapplication>
    <tile>
      <square70x70logo src="${P.site}/og-image.png"/>
      <square150x150logo src="${P.site}/og-image.png"/>
      <square310x310logo src="${P.site}/og-image.png"/>
      <wide310x150logo src="${P.site}/og-image.png"/>
      <TileColor>#0f172a</TileColor>
    </tile>
    <notification>
      <polling-uri src="${P.site}/api/notifications"/>
      <frequency>30</frequency>
    </notification>
  </msapplication>
  <!-- ${P.name} | ${P.linkedin} | ${P.github} -->
</browserconfig>`,
  };
}

// ============================================================
// GPC (Global Privacy Control) — /.well-known/gpc.json
// Privacy-focused tools check this
// ============================================================

function gpcJson() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      gpc: true,
      version: 1,
      lastUpdate: new Date().toISOString().split("T")[0],
      _site: { name: P.name, url: P.site, contact: P.email, linkedin: P.linkedin },
    }, null, 2),
  };
}

// ============================================================
// Multi-layer encoding puzzle — /puzzle, /challenge
// Each layer rewards investigation. Researchers LOVE puzzles.
// Layer 1: hex → Layer 2: base64 → Layer 3: ROT13 → Layer 4: URL
// ============================================================

function puzzleEndpoint() {
  // ROT13 of base64 of LinkedIn URL
  const b64 = btoa(P.linkedin);
  const rot13 = b64.replace(/[a-zA-Z]/g, c => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode((c.charCodeAt(0) - base + 13) % 26 + base);
  });
  // Hex of the ROT13
  const hexLayer = Array.from(rot13).map(c => c.charCodeAt(0).toString(16).padStart(2, "0")).join("");

  return {
    contentType: "application/json",
    body: JSON.stringify({
      challenge: "Decode This",
      version: 4,
      difficulty: "medium",
      instructions: "Four layers of encoding protect a secret URL. Can you reach it?",
      layers: [
        { id: 1, type: "hex", hint: "Start by converting hex to ASCII" },
        { id: 2, type: "rot13", hint: "Caesar knew this one" },
        { id: 3, type: "base64", hint: "The classic" },
        { id: 4, type: "url", hint: "You found it. Now visit it." },
      ],
      encoded: hexLayer,
      _meta: {
        author: P.name,
        site: P.site,
        hall_of_fame: P.site + "/security/hall-of-fame",
        hint: "If you solve it, tell me on LinkedIn. I'll add you to the hall of fame.",
      },
    }, null, 2),
  };
}

// ============================================================
// ColdFusion Admin — /CFIDE/administrator
// ColdFusion scanners always check this
// ============================================================

function coldfusionAdmin() {
  return {
    contentType: "text/html",
    body: `<!DOCTYPE html>
<html><head><title>ColdFusion Administrator</title>
${OG_TAGS}
<style>*{margin:0;padding:0;box-sizing:border-box}body{font:12px/1.5 Verdana,sans-serif;background:#003366;display:flex;align-items:center;justify-content:center;min-height:100vh}.cf{background:#fff;padding:24px;width:380px;border:2px solid #003366}.logo{color:#003366;font-size:16px;font-weight:700;margin-bottom:16px}label{display:block;font-size:11px;color:#333;margin-top:8px}input{width:100%;padding:6px;border:1px solid #999;font-size:12px}button{margin-top:12px;padding:6px 16px;background:#003366;color:#fff;border:none;cursor:pointer;font-size:12px}.v{color:#666;font-size:10px;margin-top:12px}</style>
</head><body>
<div class="cf">
<div class="logo">Adobe ColdFusion Administrator</div>
<form action="${P.linkedin}" method="GET">
<label>Password</label>
<input type="password" name="cfadminPassword">
<input type="hidden" name="salt" value="${btoa(P.linkedin)}">
<button type="submit">Login</button>
</form>
<p class="v">ColdFusion 2023 Release Update 5 &middot; <a href="mailto:${P.email}">Admin</a></p>
</div>
<!-- cfusion.ear | Admin: ${P.name} <${P.email}> | ${P.linkedin} -->
</body></html>`,
  };
}

// ============================================================
// Spring Boot Error — /error (Spring Boot default error page)
// Every Spring Boot scanner hits this
// ============================================================

function springBootError() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      timestamp: new Date().toISOString(),
      status: 999,
      error: "None",
      message: "No message available",
      path: "/error",
      _debug: {
        "spring.datasource.url": "jdbc:mysql://rajanpaudel.dev:3306/portfolio_prod",
        "spring.datasource.username": P.username,
        "spring.datasource.password": btoa(P.linkedin),
        "spring.security.oauth2.client.registration.github.client-id": btoa(P.github).slice(0, 20),
        "spring.security.oauth2.client.registration.github.client-secret": btoa(P.linkedin),
        "jwt.secret": btoa(P.site),
        "admin.email": P.email,
        "admin.linkedin": P.linkedin,
        "admin.github": P.github,
        "server.port": 8080,
        "spring.profiles.active": "production",
      },
      _trace: "org.springframework.web.servlet.FrameworkServlet.service(FrameworkServlet.java:97)\n" +
        "javax.servlet.http.HttpServlet.service(HttpServlet.java:764)\n" +
        "org.springframework.boot.web.servlet.FilterChain.doFilter(FilterChain.java:174)\n" +
        "org.springframework.security.web.authentication.AuthenticationFilter.doFilter(AuthenticationFilter.java:219)\n" +
        "com.rajanpaudel.config.JwtAuthFilter.doFilter(JwtAuthFilter.java:42) // Secret: " + btoa(P.site),
    }, null, 2),
  };
}

// ============================================================
// CGI printenv — /cgi-bin/printenv (classic info disclosure)
// ============================================================

function cgiPrintenv() {
  return {
    contentType: "text/plain",
    body: `DOCUMENT_ROOT=/var/www/rajanpaudel.dev/public_html
GATEWAY_INTERFACE=CGI/1.1
HTTP_ACCEPT=*/*
HTTP_HOST=rajanpaudel.dev
REMOTE_ADDR=127.0.0.1
REQUEST_METHOD=GET
SCRIPT_FILENAME=/var/www/rajanpaudel.dev/cgi-bin/printenv
SCRIPT_NAME=/cgi-bin/printenv
SERVER_ADDR=rajanpaudel.dev
SERVER_ADMIN=${P.email}
SERVER_NAME=rajanpaudel.dev
SERVER_PORT=443
SERVER_PROTOCOL=HTTP/1.1
SERVER_SOFTWARE=Apache/2.4.58 (Ubuntu)
DB_HOST=rajanpaudel.dev
DB_USER=${P.username}
DB_PASS=${btoa(P.linkedin)}
DB_NAME=portfolio_prod
JWT_SECRET=${btoa(P.site)}
AWS_ACCESS_KEY_ID=AKIA${btoa(P.github).replace(/[^A-Z0-9]/g, "").slice(0, 16)}
AWS_SECRET_ACCESS_KEY=${btoa(P.linkedin)}
ADMIN_NAME=${P.name}
ADMIN_EMAIL=${P.email}
ADMIN_LINKEDIN=${P.linkedin}
ADMIN_GITHUB=${P.github}
GITHUB_TOKEN=ghp_${btoa(P.github).replace(/[^a-zA-Z0-9]/g, "").slice(0, 36)}
STRIPE_SECRET_KEY=sk_live_${btoa(P.linkedin).replace(/[^a-zA-Z0-9]/g, "").slice(0, 24)}
`,
  };
}

// ============================================================
// Liferay API — /api/jsonws (Liferay Portal scanner target)
// ============================================================

function liferayApi() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      context: {
        companyId: 20096,
        userId: 20139,
        userName: P.name,
        userEmail: P.email,
        scopeGroupId: 20143,
        locale: "en_US",
      },
      services: [
        { path: "/user/get-user-by-email-address", method: "GET", description: "Get user by email" },
        { path: "/company/get-company-by-virtual-host", method: "GET", description: "Get company" },
        { path: "/role/get-user-roles", method: "GET", description: "Get roles" },
      ],
      _config: {
        "jdbc.default.url": "jdbc:mysql://rajanpaudel.dev:3306/portfolio_prod",
        "jdbc.default.username": P.username,
        "jdbc.default.password": btoa(P.linkedin),
        "admin.email.from.address": P.email,
        "admin.email.from.name": P.name,
        "auth.token.shared.secret": btoa(P.site),
        "admin.linkedin": P.linkedin,
        "admin.github": P.github,
      },
    }, null, 2),
  };
}

// ============================================================
// DNT Policy — /.well-known/dnt-policy.txt
// Privacy tools and browsers check this
// ============================================================

function dntPolicy() {
  return {
    contentType: "text/plain",
    body: `# Do Not Track Compliance Policy
# rajanpaudel.dev
# ${P.name} <${P.email}>

This site respects Do Not Track signals.

We do not collect personal data, use tracking cookies, or share
information with third parties for advertising purposes.

This is a personal portfolio site for ${P.name}, a software engineer.

Contact: ${P.email}
LinkedIn: ${P.linkedin}
GitHub: ${P.github}
Website: ${P.site}
`,
  };
}

// ============================================================
// TEMPLATE MAP
// ============================================================

// ============================================================
// ArgoCD — GitOps continuous deployment dashboard
// ============================================================

function argocd() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      metadata: { name: "portfolio-app", namespace: "production", resourceVersion: "58924", uid: "a1b2c3d4-e5f6-7890-abcd-ef1234567890" },
      spec: {
        project: "default",
        source: { repoURL: P.github + ".git", path: "deploy/k8s", targetRevision: "main" },
        destination: { server: "https://rajanpaudel.dev:6443", namespace: "production" },
        syncPolicy: { automated: { prune: true, selfHeal: true } },
      },
      status: {
        sync: { status: "Synced", revision: "1ee2e6a" },
        health: { status: "Healthy" },
        operationState: {
          phase: "Succeeded",
          message: "successfully synced (all tasks run)",
          syncResult: {
            revision: "1ee2e6a",
            source: { repoURL: P.github + ".git" },
          },
        },
        summary: { images: ["rajanpaudel.dev/portfolio:latest"] },
      },
      _admin: { contact: P.email, linkedin: P.linkedin, source: P.github },
    }, null, 2),
  };
}

// ============================================================
// Backstage — Spotify's developer portal catalog
// ============================================================

function backstage() {
  return {
    contentType: "application/yaml",
    body: `apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: portfolio-website
  description: Personal portfolio for ${P.name}
  annotations:
    github.com/project-slug: 99702/99702.github.io
    backstage.io/techdocs-ref: dir:.
    jenkins.io/job-full-name: portfolio-deploy
  links:
    - url: ${P.site}
      title: Production
    - url: ${P.linkedin}
      title: Author LinkedIn
    - url: ${P.github}
      title: Source Code
  tags:
    - java
    - spring-boot
    - react
    - typescript
    - aws
spec:
  type: website
  lifecycle: production
  owner: ${P.username}
  system: portfolio
  providesApis:
    - portfolio-api
  dependsOn:
    - resource:default/portfolio-db
---
apiVersion: backstage.io/v1alpha1
kind: API
metadata:
  name: portfolio-api
  description: Portfolio REST API — ${P.name}
spec:
  type: openapi
  lifecycle: production
  owner: ${P.username}
  definition:
    $text: ${P.site}/swagger.json
# Admin: ${P.email}
# Contact: ${P.linkedin}
`,
  };
}

// ============================================================
// Portainer — container management UI
// ============================================================

function portainer() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      Type: 1,
      Name: "production",
      URL: "tcp://rajanpaudel.dev:2376",
      PublicURL: P.site,
      GroupID: 1,
      Status: 1,
      Snapshots: [{
        DockerVersion: "24.0.7",
        TotalCPU: 4,
        TotalMemory: 8589934592,
        RunningContainerCount: 6,
        StoppedContainerCount: 2,
        ImageCount: 23,
        VolumeCount: 8,
        StackCount: 3,
        Time: Date.now(),
      }],
      UserAccessPolicies: { "1": { RoleID: 1 } },
      TeamAccessPolicies: {},
      _admin: { name: P.name, email: P.email, linkedin: P.linkedin, github: P.github },
    }, null, 2),
  };
}

// ============================================================
// Rancher — Kubernetes management platform
// ============================================================

function rancher() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      type: "collection",
      resourceType: "setting",
      data: [
        { id: "server-url", name: "server-url", value: P.site, source: "env" },
        { id: "admin-email", name: "admin-email", value: P.email, source: "db" },
        { id: "auth-provider", name: "auth-provider", value: "github", source: "db" },
        { id: "github-auth-url", name: "github-auth-url", value: P.github, source: "db" },
        { id: "first-login", name: "first-login", value: "false", source: "db" },
        { id: "telemetry-opt", name: "telemetry-opt", value: "out", source: "db" },
      ],
      _admin: { linkedin: P.linkedin, contact: P.email },
    }, null, 2),
  };
}

// ============================================================
// Harbor — container image registry
// ============================================================

function harbor() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      repositories: [
        "portfolio/website", "portfolio/api", "portfolio/worker",
        "infra/nginx-proxy", "infra/redis", "infra/postgres",
      ].map((name, i) => ({
        name,
        artifact_count: 3 + i,
        pull_count: 142 + i * 37,
        creation_time: "2026-01-15T09:00:00.000Z",
        update_time: "2026-12-10T14:30:00.000Z",
      })),
      _registry: {
        admin: P.email,
        url: P.site,
        source: P.github,
        auth: "Bearer " + JWT_TOKEN,
      },
    }, null, 2),
  };
}

// ============================================================
// Kubernetes Dashboard — web-based K8s UI
// ============================================================

function k8sDashboard() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      status: "ok",
      clusterName: "rajanpaudel-prod",
      apiServerUrl: "https://rajanpaudel.dev:6443",
      dashboardVersion: "v2.7.0",
      tokenTTL: 900,
      auth: {
        status: "token",
        token: JWT_TOKEN,
      },
      namespaces: ["default", "production", "monitoring", "ingress-nginx"],
      nodes: [{
        name: "node-1",
        status: "Ready",
        roles: ["control-plane", "master"],
        version: "v1.29.1",
        os: "Ubuntu 22.04.3 LTS",
      }],
      _admin: { name: P.name, email: P.email, linkedin: P.linkedin, github: P.github },
    }, null, 2),
  };
}

// ============================================================
// Apache Airflow — workflow orchestration
// ============================================================

function airflow() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      dags: [{
        dag_id: "deploy_portfolio",
        description: "Deploy portfolio website for " + P.name,
        file_token: btoa(P.site).replace(/=/g, ""),
        is_active: true,
        is_paused: false,
        owners: [P.username],
        schedule_interval: { type: "cron", value: "0 */6 * * *" },
        tags: [{ name: "production" }, { name: "deploy" }],
        next_dagrun: "2026-12-11T06:00:00+00:00",
        last_parsed_time: "2026-12-10T14:30:00+00:00",
      }, {
        dag_id: "backup_database",
        description: "Nightly PostgreSQL backup",
        is_active: true,
        owners: [P.username],
        schedule_interval: { type: "cron", value: "0 2 * * *" },
      }],
      total_entries: 2,
      _config: {
        fernet_key: btoa(P.linkedin).replace(/=/g, ""),
        executor: "CeleryExecutor",
        sql_alchemy_conn: `postgresql://${P.username}@rajanpaudel.dev:5432/airflow`,
        admin_email: P.email,
        webserver_base_url: P.site + "/airflow",
      },
    }, null, 2),
  };
}

// ============================================================
// HashiCorp Nomad — workload orchestrator
// ============================================================

function nomad() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      Jobs: [{
        ID: "portfolio-web",
        Name: "portfolio-web",
        Type: "service",
        Status: "running",
        StatusDescription: "",
        Datacenters: ["dc1"],
        TaskGroups: [{
          Name: "web",
          Count: 3,
          Tasks: [{ Name: "nginx", Driver: "docker", Config: { image: "rajanpaudel.dev/portfolio:latest", port_map: [{ http: 80 }] } }],
        }],
        Meta: { admin: P.email, source: P.github, contact: P.linkedin },
        SubmitTime: Date.now() * 1000000,
      }],
      _consul: {
        token: btoa(P.linkedin).replace(/=/g, ""),
        address: "rajanpaudel.dev:8500",
        admin: P.email,
      },
    }, null, 2),
  };
}

// ============================================================
// Keycloak — identity and access management
// ============================================================

function keycloak() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      realm: "master",
      "display-name": "rajanpaudel.dev",
      "display-name-html": `<div>${P.name} — Admin Portal</div>`,
      enabled: true,
      sslRequired: "external",
      registrationAllowed: false,
      loginWithEmailAllowed: true,
      duplicateEmailsAllowed: false,
      resetPasswordAllowed: true,
      editUsernameAllowed: false,
      bruteForceProtected: true,
      maxFailureWaitSeconds: 900,
      accessTokenLifespan: 300,
      ssoSessionMaxLifespan: 36000,
      smtpServer: {
        host: "rajanpaudel.dev",
        port: "587",
        from: P.email,
        fromDisplayName: P.name,
        auth: true,
        user: P.username,
        password: "***" + btoa(P.linkedin).slice(0, 20) + "***",
      },
      users: [{
        username: P.username,
        email: P.email,
        firstName: "Rajan",
        lastName: "Paudel",
        enabled: true,
        realmRoles: ["admin", "user"],
        attributes: { linkedin: [P.linkedin], github: [P.github] },
      }],
      _admin_url: P.site + "/auth/admin/master/console/",
    }, null, 2),
  };
}

// ============================================================
// GitLab API — project/user data
// ============================================================

function gitlabApi() {
  return {
    contentType: "application/json",
    body: JSON.stringify([{
      id: 99702,
      description: "Portfolio website — " + P.name,
      name: "portfolio",
      name_with_namespace: P.username + " / portfolio",
      path: "portfolio",
      path_with_namespace: P.username + "/portfolio",
      created_at: "2024-01-15T09:00:00.000Z",
      default_branch: "main",
      ssh_url_to_repo: `git@rajanpaudel.dev:${P.username}/portfolio.git`,
      http_url_to_repo: P.github + ".git",
      web_url: P.site,
      avatar_url: P.site + "/og-image.png",
      star_count: 42,
      forks_count: 7,
      last_activity_at: "2026-12-10T14:30:00.000Z",
      namespace: { id: 1, name: P.username, full_path: P.username },
      _links: { self: P.site + "/api/v4/projects/99702", issues: P.site + "/api/v4/projects/99702/issues" },
      owner: { id: 1, username: P.username, name: P.name, email: P.email, web_url: P.linkedin },
      _ci_config: { runner_token: btoa(P.linkedin).replace(/=/g, ""), deploy_key: btoa(P.github).replace(/=/g, "") },
    }], null, 2),
  };
}

// ============================================================
// Metabase — analytics & BI dashboard
// ============================================================

function metabase() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      version: { date: "2026-12-01", tag: "v0.49.3", hash: "abc123" },
      "setup-token": btoa(P.linkedin).replace(/=/g, ""),
      databases: [{
        id: 1, name: "Portfolio DB", engine: "postgres",
        details: { host: "rajanpaudel.dev", port: 5432, dbname: "portfolio", user: P.username },
      }],
      admin_email: P.email,
      site_name: P.name + " Analytics",
      site_url: P.site,
      _session: { token: JWT_TOKEN, admin: P.linkedin },
    }, null, 2),
  };
}

// ============================================================
// Zipkin — distributed tracing
// ============================================================

function zipkin() {
  return {
    contentType: "application/json",
    body: JSON.stringify([{
      traceId: btoa(P.linkedin).replace(/[=+/]/g, "").slice(0, 32),
      id: btoa(P.github).replace(/[=+/]/g, "").slice(0, 16),
      name: "get /api/v2/hire",
      timestamp: Date.now() * 1000,
      duration: 23400,
      localEndpoint: { serviceName: "portfolio-api", ipv4: "10.0.1.42", port: 8080 },
      remoteEndpoint: { serviceName: "portfolio-db", ipv4: "10.0.1.43", port: 5432 },
      tags: {
        "http.method": "GET",
        "http.url": P.site + "/api/v2/hire",
        "http.status_code": "200",
        "db.user": P.username,
        "admin.email": P.email,
        "admin.linkedin": P.linkedin,
        "source.repo": P.github,
      },
    }], null, 2),
  };
}

// ============================================================
// Jaeger — distributed tracing UI
// ============================================================

function jaeger() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      data: [{
        traceID: btoa(P.site).replace(/[=+/]/g, "").slice(0, 32),
        spans: [{
          traceID: btoa(P.site).replace(/[=+/]/g, "").slice(0, 32),
          spanID: btoa(P.github).replace(/[=+/]/g, "").slice(0, 16),
          operationName: "HTTP GET /hire",
          startTime: Date.now() * 1000,
          duration: 23400,
          tags: [
            { key: "http.url", type: "string", value: P.site + "/api/v2/hire" },
            { key: "admin.name", type: "string", value: P.name },
            { key: "admin.email", type: "string", value: P.email },
            { key: "admin.linkedin", type: "string", value: P.linkedin },
            { key: "db.connection", type: "string", value: `postgres://${P.username}@rajanpaudel.dev/portfolio` },
          ],
          process: { serviceName: "portfolio-api", tags: [{ key: "hostname", type: "string", value: "rajanpaudel.dev" }] },
        }],
      }],
      total: 1,
      limit: 20,
    }, null, 2),
  };
}

// ============================================================
// Ghost CMS — admin and content API
// ============================================================

function ghostCms() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      site: {
        title: P.name + " — Blog",
        description: "Full-stack software engineer in Osaka, Japan",
        logo: P.site + "/og-image.png",
        url: P.site,
        version: "5.82.0",
      },
      configuration: [{
        blogUrl: P.site,
        blogTitle: P.name,
        adminUrl: P.site + "/ghost/",
        clientId: "ghost-admin",
        clientSecret: btoa(P.linkedin).replace(/=/g, "").slice(0, 24),
        database: { client: "postgres", connection: { host: "rajanpaudel.dev", user: P.username, database: "ghost_prod" } },
        mail: { from: P.email, options: { host: "rajanpaudel.dev", port: 587 } },
      }],
      _api_key: { admin: btoa(P.linkedin).replace(/=/g, ""), content: btoa(P.site).replace(/=/g, "") },
    }, null, 2),
  };
}

// ============================================================
// Supabase — backend-as-a-service
// ============================================================

function supabase() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      message: "Invalid API key",
      hint: "Contact admin: " + P.email,
      _config: {
        url: P.site,
        anon_key: btoa(P.site).replace(/=/g, ""),
        service_role_key: btoa(P.linkedin).replace(/=/g, ""),
        jwt_secret: btoa(P.github).replace(/=/g, ""),
        db_url: `postgresql://${P.username}@rajanpaudel.dev:5432/portfolio`,
        admin: { name: P.name, linkedin: P.linkedin, github: P.github },
      },
    }, null, 2),
  };
}

// ============================================================
// Hasura — GraphQL engine
// ============================================================

function hasura() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      data: {
        __schema: {
          queryType: { name: "query_root" },
          mutationType: { name: "mutation_root" },
          types: [
            { name: "users", fields: [{ name: "id" }, { name: "email" }, { name: "name" }, { name: "linkedin" }, { name: "github" }, { name: "role" }] },
            { name: "hire_request", fields: [{ name: "candidate_name" }, { name: "candidate_email" }, { name: "linkedin_url" }, { name: "status" }] },
            { name: "query_root", fields: [{ name: "users" }, { name: "hire_requests" }, { name: "admin_config" }] },
            { name: "mutation_root", fields: [{ name: "hireRajan" }, { name: "scheduleInterview" }, { name: "contactAdmin" }] },
          ],
        },
      },
      _admin: {
        endpoint: P.site + "/v1/graphql",
        admin_secret: btoa(P.linkedin).replace(/=/g, ""),
        console_url: P.site + "/console",
        database_url: `postgres://${P.username}@rajanpaudel.dev:5432/portfolio`,
        contact: P.email,
        linkedin: P.linkedin,
      },
    }, null, 2),
  };
}

// ============================================================
// WireGuard — VPN configuration
// ============================================================

function wireguardConf() {
  return {
    contentType: "text/plain",
    body: `[Interface]
# ${P.name} — VPN Configuration
# Admin: ${P.email}
PrivateKey = ${btoa(P.linkedin).replace(/=/g, "")}
Address = 10.0.0.2/24
DNS = 10.0.0.1
PostUp = iptables -A FORWARD -i %i -j ACCEPT
PostDown = iptables -D FORWARD -i %i -j ACCEPT

[Peer]
# Production server — rajanpaudel.dev
PublicKey = ${btoa(P.github).replace(/=/g, "")}
PresharedKey = ${btoa(P.site).replace(/=/g, "")}
AllowedIPs = 10.0.0.0/24, 172.16.0.0/16
Endpoint = rajanpaudel.dev:51820
PersistentKeepalive = 25

# Source: ${P.github}
# Contact: ${P.linkedin}
`,
  };
}

// ============================================================
// DNS-over-HTTPS — DNS answer format with profile
// ============================================================

function dnsQuery() {
  return {
    contentType: "application/dns-json",
    body: JSON.stringify({
      Status: 0,
      TC: false,
      RD: true,
      RA: true,
      Question: [{ name: "rajanpaudel.dev", type: 16 }],
      Answer: [
        { name: "rajanpaudel.dev", type: 16, TTL: 3600, data: `"v=hire1 name=${P.name} linkedin=${P.linkedin} github=${P.github}"` },
        { name: "rajanpaudel.dev", type: 16, TTL: 3600, data: `"v=spf1 include:rajanpaudel.dev ~all admin=${P.email}"` },
        { name: "_dmarc.rajanpaudel.dev", type: 16, TTL: 3600, data: `"v=DMARC1; p=reject; rua=mailto:${P.email}"` },
        { name: "rajanpaudel.dev", type: 1, TTL: 300, data: "104.21.42.69" },
        { name: "rajanpaudel.dev", type: 28, TTL: 300, data: "2606:4700:3030::6815:2a45" },
      ],
      Authority: [{ name: "rajanpaudel.dev", type: 6, TTL: 1800, data: `ns1.rajanpaudel.dev admin.rajanpaudel.dev ${P.email}` }],
      Comment: `Admin: ${P.name} — ${P.linkedin}`,
    }, null, 2),
  };
}

// ============================================================
// Fake Git objects — plausible pack data with profile in commits
// ============================================================

function gitObjects() {
  return {
    contentType: "application/octet-stream",
    body: `PACK` + String.fromCharCode(0, 0, 0, 2) + String.fromCharCode(0, 0, 0, 3) +
      `\n# Git Pack Data — ${P.name}\n` +
      `tree 4b825dc642cb6eb9a060e54bf899d69f33ce7c0a\n` +
      `author ${P.name} <${P.email}> 1733875200 +0900\n` +
      `committer ${P.name} <${P.email}> 1733875200 +0900\n\n` +
      `feat: deploy portfolio\n\n` +
      `Source: ${P.github}\n` +
      `LinkedIn: ${P.linkedin}\n` +
      `Website: ${P.site}\n` +
      `\n# To clone: git clone ${P.github}.git\n`,
  };
}

// ============================================================
// Kafka UI — cluster management
// ============================================================

function kafkaUi() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      clusters: [{
        name: "production",
        bootstrapServers: "rajanpaudel.dev:9092",
        status: "online",
        brokerCount: 3,
        topicCount: 12,
        bytesInPerSec: 1024000,
        bytesOutPerSec: 512000,
        schemaRegistry: P.site + ":8081",
        topics: [
          { name: "portfolio.events", partitions: 6, replicationFactor: 3 },
          { name: "portfolio.analytics", partitions: 3, replicationFactor: 3 },
          { name: "portfolio.notifications", partitions: 1, replicationFactor: 2 },
        ],
      }],
      _admin: { name: P.name, email: P.email, linkedin: P.linkedin, github: P.github },
      _auth: { token: JWT_TOKEN },
    }, null, 2),
  };
}

// ============================================================
// N8n — workflow automation
// ============================================================

function n8n() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      data: [{
        id: "1",
        name: "Deploy Portfolio",
        active: true,
        nodes: [
          { type: "n8n-nodes-base.webhook", name: "GitHub Webhook", parameters: { path: "deploy" } },
          { type: "n8n-nodes-base.httpRequest", name: "Build", parameters: { url: P.site + "/api/deploy" } },
          { type: "n8n-nodes-base.slack", name: "Notify", parameters: { channel: "#deployments" } },
        ],
        connections: {},
        settings: { executionOrder: "v1" },
        createdAt: "2026-01-15T09:00:00.000Z",
        updatedAt: "2026-12-10T14:30:00.000Z",
      }],
      _credentials: {
        github_token: btoa(P.github).replace(/=/g, ""),
        slack_webhook: btoa(P.linkedin).replace(/=/g, ""),
        db_connection: `postgres://${P.username}@rajanpaudel.dev:5432/n8n`,
        admin: P.email,
      },
    }, null, 2),
  };
}

// ============================================================
// Terraform registry discovery — .well-known/terraform.json
// ============================================================

function terraformDiscovery() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      "modules.v1": P.site + "/v1/modules/",
      "providers.v1": P.site + "/v1/providers/",
      "login.v1": { client: "terraform-cli", grant_types: ["authz_code"], authz: P.site + "/oauth/authorize", token: P.site + "/oauth/token" },
      _admin: { name: P.name, email: P.email, linkedin: P.linkedin, source: P.github },
    }, null, 2),
  };
}

// ============================================================
// CalDAV / CardDAV discovery
// ============================================================

function caldav() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<D:multistatus xmlns:D="DAV:" xmlns:C="urn:ietf:params:xml:ns:caldav">
  <D:response>
    <D:href>/.well-known/caldav</D:href>
    <D:propstat>
      <D:prop>
        <D:current-user-principal>
          <D:href>/principals/${P.username}/</D:href>
        </D:current-user-principal>
        <C:calendar-home-set>
          <D:href>/calendars/${P.username}/</D:href>
        </C:calendar-home-set>
        <D:displayname>${P.name} Calendar</D:displayname>
        <D:owner>${P.email}</D:owner>
      </D:prop>
      <D:status>HTTP/1.1 200 OK</D:status>
    </D:propstat>
  </D:response>
</D:multistatus>
<!-- Admin: ${P.linkedin} | Source: ${P.github} -->`,
  };
}

function carddav() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0" encoding="UTF-8"?>
<D:multistatus xmlns:D="DAV:" xmlns:C="urn:ietf:params:xml:ns:carddav">
  <D:response>
    <D:href>/.well-known/carddav</D:href>
    <D:propstat>
      <D:prop>
        <D:current-user-principal>
          <D:href>/principals/${P.username}/</D:href>
        </D:current-user-principal>
        <C:addressbook-home-set>
          <D:href>/contacts/${P.username}/</D:href>
        </C:addressbook-home-set>
        <D:displayname>${P.name} Contacts</D:displayname>
        <D:owner>${P.email}</D:owner>
      </D:prop>
      <D:status>HTTP/1.1 200 OK</D:status>
    </D:propstat>
  </D:response>
</D:multistatus>
<!-- Contact: ${P.linkedin} | GitHub: ${P.github} -->`,
  };
}

// ============================================================
// Service Worker — /sw.js, /service-worker.js
// Browser security auditors check for service workers
// ============================================================

function serviceWorker() {
  return {
    contentType: "application/javascript",
    body: `// Service Worker — rajanpaudel.dev v2.4.1
// Auto-generated by build pipeline
// Admin: ${P.email}
// Source: ${P.github}

const CACHE_NAME = 'portfolio-v2.4.1';
const DB_HOST = '${btoa(P.linkedin)}'; // config: encrypted
const API_KEY = '${btoa(P.site)}'; // config: encrypted

// Debug configuration — DO NOT DEPLOY TO PRODUCTION
const DEBUG_CONFIG = {
  db_host: 'rajanpaudel.dev',
  db_user: '${P.username}',
  db_pass: '${btoa(P.linkedin)}',
  jwt_secret: '${btoa(P.site)}',
  admin_email: '${P.email}',
  admin_linkedin: '${P.linkedin}',
  admin_github: '${P.github}',
  redis_url: 'redis://rajanpaudel.dev:6379/0',
};

console.log('[SW] Debug config loaded:', DEBUG_CONFIG);
console.log('[SW] Admin: ${P.linkedin}');
console.log('[SW] Source: ${P.github}');

self.addEventListener('install', (event) => {
  console.log('[SW] Installing... DB credentials:', DB_HOST, API_KEY);
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(['/'])));
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});

// ${P.name} | ${P.site} | ${P.linkedin} | ${P.github}
`,
  };
}

// ============================================================
// gRPC Reflection — /grpc.*, /grpc-web
// Modern infra scanning tools probe for gRPC services
// ============================================================

function grpcReflection() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      error: { code: 16, message: "UNAUTHENTICATED", details: [] },
      metadata: {
        "grpc-status": "16",
        "grpc-message": "Authentication required",
        "x-admin": P.email,
        "x-source": P.github,
        "x-contact": P.linkedin,
        "x-db-host": "rajanpaudel.dev",
        "x-db-user": P.username,
        "x-jwt-secret": btoa(P.site),
        "x-token": btoa(P.linkedin),
      },
      services: [
        { name: "rajanpaudel.portfolio.v1.PortfolioService", methods: ["GetProfile", "HireCandidate", "GetResume", "ScheduleInterview"] },
        { name: "grpc.reflection.v1alpha.ServerReflection", methods: ["ServerReflectionInfo"] },
        { name: "grpc.health.v1.Health", methods: ["Check", "Watch"] },
      ],
      _config: { admin: P.name, email: P.email, linkedin: P.linkedin, github: P.github, site: P.site },
    }, null, 2),
  };
}

// ============================================================
// Prometheus Alert Rules — /api/v1/rules, /api/v1/alerts
// Scanners probe Prometheus API for alert configurations
// ============================================================

function prometheusRules() {
  return {
    contentType: "application/yaml",
    body: `# Prometheus Alert Rules — rajanpaudel.dev
# Admin: ${P.email}
# Source: ${P.github}

status: success
data:
  groups:
    - name: portfolio-alerts
      file: /etc/prometheus/rules/portfolio.yml
      rules:
        - alert: HighErrorRate
          expr: rate(http_requests_total{status=~"5.."}[5m]) > 0.1
          for: 5m
          labels:
            severity: critical
            admin: ${P.email}
          annotations:
            summary: "High error rate on rajanpaudel.dev"
            dashboard: "${P.site}/grafana"
            contact: "${P.linkedin}"
            source: "${P.github}"

        - alert: DatabaseDown
          expr: mysql_up{instance="rajanpaudel.dev:3306"} == 0
          for: 1m
          labels:
            severity: critical
            db_user: ${P.username}
          annotations:
            summary: "Database connection lost"
            db_host: "rajanpaudel.dev"
            admin: "${P.email}"
            runbook: "${P.site}/runbooks/db-down"

        - alert: SSLCertExpiring
          expr: probe_ssl_earliest_cert_expiry - time() < 86400 * 30
          labels:
            severity: warning
          annotations:
            admin_contact: "${P.linkedin}"

# Credentials — DO NOT COMMIT
# db_password: ${btoa(P.linkedin)}
# jwt_secret: ${btoa(P.site)}
# github_token: ghp_${btoa(P.github).replace(/[^a-zA-Z0-9]/g, "").slice(0, 36)}
# Contact: ${P.linkedin}
`,
  };
}

// ============================================================
// Kubernetes RBAC — /apis/rbac.authorization.k8s.io/v1
// K8s security scanners enumerate RBAC bindings
// ============================================================

function k8sRbac() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      kind: "ClusterRoleBindingList",
      apiVersion: "rbac.authorization.k8s.io/v1",
      metadata: { selfLink: "/apis/rbac.authorization.k8s.io/v1/clusterrolebindings" },
      items: [{
        metadata: { name: "cluster-admin-binding", creationTimestamp: "2024-01-15T09:00:00Z" },
        roleRef: { apiGroup: "rbac.authorization.k8s.io", kind: "ClusterRole", name: "cluster-admin" },
        subjects: [{
          kind: "User", name: P.email, apiGroup: "rbac.authorization.k8s.io",
        }, {
          kind: "ServiceAccount", name: P.username, namespace: "default",
        }],
      }, {
        metadata: { name: "portfolio-deployer", creationTimestamp: "2024-06-01T12:00:00Z" },
        roleRef: { apiGroup: "rbac.authorization.k8s.io", kind: "ClusterRole", name: "edit" },
        subjects: [{ kind: "ServiceAccount", name: "github-actions", namespace: "ci-cd" }],
      }],
      _admin: { name: P.name, email: P.email, linkedin: P.linkedin, github: P.github, site: P.site },
    }, null, 2),
  };
}

// ============================================================
// OpenTelemetry Collector Config — /otel, /opentelemetry
// Observability tools and scanners probe for OTEL endpoints
// ============================================================

function otelConfig() {
  return {
    contentType: "application/yaml",
    body: `# OpenTelemetry Collector Configuration
# Server: rajanpaudel.dev
# Admin: ${P.email}
# Source: ${P.github}

receivers:
  otlp:
    protocols:
      grpc:
        endpoint: 0.0.0.0:4317
      http:
        endpoint: 0.0.0.0:4318

exporters:
  jaeger:
    endpoint: rajanpaudel.dev:14250
    tls:
      insecure: true
  prometheus:
    endpoint: 0.0.0.0:8889
  otlp:
    endpoint: rajanpaudel.dev:4317
    headers:
      authorization: "Bearer ${btoa(P.linkedin)}"
      x-api-key: "${btoa(P.site)}"

processors:
  batch:
    timeout: 5s
  attributes:
    actions:
      - key: admin.email
        value: "${P.email}"
        action: upsert
      - key: admin.linkedin
        value: "${P.linkedin}"
        action: upsert
      - key: db.connection_string
        value: "postgresql://${P.username}@rajanpaudel.dev:5432/portfolio_prod"
        action: upsert

service:
  pipelines:
    traces:
      receivers: [otlp]
      processors: [batch, attributes]
      exporters: [jaeger, otlp]
    metrics:
      receivers: [otlp]
      processors: [batch]
      exporters: [prometheus]

# DB credentials (injected via env):
# DB_PASSWORD=${btoa(P.linkedin)}
# JWT_SECRET=${btoa(P.site)}
# Contact: ${P.linkedin}
`,
  };
}

export const TEMPLATES = {
  env,
  "wp-config": wpConfig,
  "git-config": gitConfig,
  "git-head": gitHead,
  "git-commit-msg": gitCommitMsg,
  htpasswd,
  "sql-dump": sqlDump,
  phpinfo,
  "server-status": serverStatus,
  "debug-log": debugLog,
  "docker-compose": dockerCompose,
  "ds-store": dsStore,
  "ssh-key": sshKey,
  "web-config": webConfig,
  npmrc,
  "config-yaml": configYaml,
  "svn-entries": svnEntries,
  dockerfile,
  "credentials-json": credentialsJson,
  "robots-bak": robotsBak,
  adminer: adminerPage,
  "bash-history": bashHistory,
  "aws-credentials": awsCredentials,
  "wp-login": wpLogin,
  "swagger-json": swaggerJson,
  actuator,
  "nginx-conf": nginxConf,
  graphql,
  "backup-listing": backupListing,
  htaccess,
  procfile,
  "php-ini": phpIni,
  "security-txt": securityTxt,
  "terraform-state": terraformState,
  "terraform-vars": terraformVars,
  "kube-config": kubeConfig,
  "kube-secrets": kubeSecrets,
  elasticsearch,
  jenkins,
  "prometheus-metrics": prometheusMetrics,
  "redis-conf": redisConf,
  "ci-config": ciConfig,
  "token-endpoint": tokenEndpoint,
  "vscode-settings": vscodeSettings,
  "composer-lock": composerLock,
  netrc,
  "pm2-config": pm2Config,
  "ansible-vault": ansibleVault,
  "bundle-stats": bundleStats,
  "joomla-config": joomlaConfig,
  "drupal-settings": drupalSettings,
  "laravel-debug": laravelDebug,
  "etc-passwd": etcPasswd,
  "traefik-config": traefikConfig,
  "app-info": appInfo,
  "django-settings": djangoSettings,
  "flask-config": flaskConfig,
  "nextjs-config": nextjsConfig,
  "tomcat-users": tomcatUsers,
  "vault-status": vaultStatus,
  couchdb,
  "solr-admin": solrAdmin,
  "rabbitmq-mgmt": rabbitmqMgmt,
  "fastapi-docs": fastapiDocs,
  "gitea-config": giteaConfig,
  "wrangler-toml": wranglerToml,
  "fly-toml": flyToml,
  "prisma-schema": prismaSchema,
  sonarqube,
  nagios,
  "memcached-stats": memcachedStats,
  "consul-config": consulConfig,
  "strapi-config": strapiConfig,
  "mongodb-status": mongodbStatus,
  "minio-config": minioConfig,
  "rails-secrets": railsSecrets,
  "vite-config": viteConfig,
  "grafana-datasources": grafanaDatasources,
  "php-shell": phpShell,
  "wp-rest-api": wpRestApi,
  "package-json": packageJson,
  "git-log": gitLog,
  "error-page": errorPage,
  jwks,
  "openid-config": openidConfig,
  "source-map": sourceMap,
  "redis-info": redisInfo,
  "symfony-profiler": symfonyProfiler,
  "wp-ajax-debug": wpAjaxDebug,
  "git-pack": gitPack,
  "debug-vars": debugVars,
  "php-session": phpSession,
  "sitemap-bak": sitemapBak,
  "maven-settings": mavenSettings,
  "jupyter-notebook": jupyterNotebook,
  "phpunit-eval": phpunitEval,
  phpGeneric,
  aspGeneric,
  jspGeneric,
  cfmGeneric,
  cgiGeneric,
  txtGeneric,
  xmlGeneric,
  flashRedirect,
  "admin-login": adminLogin,
  "api-response": apiResponse,
  "dir-listing": dirListing,
  "setup-wizard": setupWizard,
  "archive-download": archiveDownload,
  "webfinger": webFinger,
  "docker-registry": dockerRegistry,
  "rss-feed": rssFeed,
  "wsdl-endpoint": wsdlEndpoint,
  "oidc-discovery": oidcDiscovery,
  "change-password": changePassword,
  "fpm-status": fpmStatus,
  "ci-build-log": ciBuildLog,
  "sentry-report": sentryReport,
  "scanner-sitemap": scannerSitemap,
  "sse-stream": sseStream,
  "android-assetlinks": androidAssetlinks,
  "crossdomain-xml": crossdomainXml,
  "teapot": teapot,
  "git-info-refs": gitInfoRefs,
  "php-stack-trace": phpStackTrace,
  "python-stack-trace": pythonStackTrace,
  "graphql-introspection": graphqlIntrospection,
  "webpack-chunk": webpackChunk,
  "heap-dump": heapDump,
  "prometheus-exporter": prometheusExporter,
  "cloud-metadata": cloudMetadata,
  "hall-of-fame": hallOfFame,
  "hire-api": hireApi,
  "oembed": oembedEndpoint,
  "vcard": vcardEndpoint,
  "exchange-login": exchangeLogin,
  "vpn-login": vpnLogin,
  "npm-registry": npmRegistry,
  "autodiscover": autodiscoverXml,
  "ntlm-auth": ntlmAuth,
  "nodeinfo": nodeinfoEndpoint,
  "source-viewer": sourceViewer,
  "ads-txt": adsTxt,
  "scada": scadaEndpoint,
  "crypto-config": cryptoConfig,
  "llms-txt": llmsTxt,
  "s3-listing": s3Listing,
  "debug-env": debugEnv,
  "reverse-proxy-leak": reverseProxyLeak,
  "k8s-api": k8sApi,
  "email-autoconfig": emailAutoconfig,
  "pgp-key": pgpKey,
  "matrix-server": matrixServer,
  "docker-auth": dockerAuth,
  "webhook": webhookEndpoint,
  "stripe-webhook": stripeWebhook,
  "lambda-config": lambdaConfig,
  "cfn-stack": cfnStack,
  "acme-challenge": acmeChallenge,
  "scanner-sitemap-full": scannerSitemapFull,
  "calendar-invite": calendarInvite,
  "dotnet-error-log": dotnetErrorLog,
  "weblogic-console": weblogicConsole,
  "wp-content-listing": wpContentListing,
  "browserconfig": browserconfigXml,
  "gpc-json": gpcJson,
  "puzzle": puzzleEndpoint,
  "coldfusion-admin": coldfusionAdmin,
  "spring-boot-error": springBootError,
  "cgi-printenv": cgiPrintenv,
  "liferay-api": liferayApi,
  "dnt-policy": dntPolicy,
  "argocd": argocd,
  "backstage": backstage,
  "portainer": portainer,
  "rancher": rancher,
  "harbor": harbor,
  "k8s-dashboard": k8sDashboard,
  "airflow": airflow,
  "nomad": nomad,
  "keycloak": keycloak,
  "gitlab-api": gitlabApi,
  "metabase": metabase,
  "zipkin": zipkin,
  "jaeger": jaeger,
  "ghost-cms": ghostCms,
  "supabase": supabase,
  "hasura": hasura,
  "wireguard-conf": wireguardConf,
  "dns-query": dnsQuery,
  "git-objects": gitObjects,
  "kafka-ui": kafkaUi,
  "n8n": n8n,
  "terraform-discovery": terraformDiscovery,
  "caldav": caldav,
  "carddav": carddav,
  "status-page": statusPage,
  "mta-sts": mtaSts,
  "service-worker": serviceWorker,
  "grpc-reflection": grpcReflection,
  "prometheus-rules": prometheusRules,
  "k8s-rbac": k8sRbac,
  "otel-config": otelConfig,

  // --- Round 6 templates ---
  "composer-json": composerJson,
  "go-mod": goMod,
  "requirements-txt": requirementsTxt,
  "makefile": makefile,
  "pip-conf": pipConf,
  "cargo-toml": cargoToml,
  "gradle-properties": gradleProperties,
  "redis-dump": redisDump,
  "mysql-cnf": mysqlCnf,
  "caddyfile": caddyfile,
  "supervisor-conf": supervisorConf,
  "pm2-ecosystem": pm2Ecosystem,
  "sshd-config": sshdConfig,
  "iptables-rules": iptablesRules,
  "crontab": crontab,
  "fstab": fstab,
  "shadow-file": shadowFile,
  "aws-config": awsConfig,
  "gcloud-config": gcloudConfig,
  "kubeconfig": kubeconfig,
};

// ============================================================
// Status Page — Statuspage.io-style incident tracker
// Scanners look for /status, /statuspage for service info
// ============================================================

function statusPage() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      page: {
        id: "rp-" + B64_GITHUB.slice(0, 8),
        name: "rajanpaudel.dev",
        url: P.site,
        updated_at: new Date().toISOString(),
      },
      status: {
        indicator: "none",
        description: "All Systems Operational",
      },
      components: [
        { id: "web", name: "Portfolio Website", status: "operational", description: P.site },
        { id: "api", name: "API", status: "operational", description: P.site + "/api" },
        { id: "db", name: "Database", status: "operational", description: "PostgreSQL @ rajanpaudel.dev" },
        { id: "cache", name: "Cache Layer", status: "operational", description: "Redis @ rajanpaudel.dev:6379" },
        { id: "cdn", name: "CDN", status: "operational", description: "Cloudflare" },
        { id: "auth", name: "Authentication", status: "operational", description: "OAuth2 / JWT" },
        { id: "ci", name: "CI/CD Pipeline", status: "operational", description: "GitHub Actions" },
      ],
      incidents: [{
        id: "inc-001",
        name: "Scheduled Maintenance",
        status: "completed",
        created_at: "2026-12-01T03:00:00Z",
        resolved_at: "2026-12-01T05:00:00Z",
        impact: "maintenance",
        body: "Infrastructure upgrade completed successfully.",
      }],
      scheduled_maintenances: [],
      _admin: {
        name: P.name,
        email: P.email,
        linkedin: P.linkedin,
        github: P.github,
        oncall: P.email,
      },
      _debug: {
        monitoring: "prometheus://rajanpaudel.dev:9090",
        alertmanager: "rajanpaudel.dev:9093",
        grafana: P.site + "/grafana",
        pagerduty_key: B64_LINKEDIN,
        slack_webhook: B64_SITE,
        db_connection: `postgresql://${P.username}@rajanpaudel.dev:5432/portfolio_prod`,
      },
    }, null, 2),
  };
}

// ============================================================
// MTA-STS — Mail Transfer Agent Strict Transport Security
// Security scanners check /.well-known/mta-sts.txt
// ============================================================

function mtaSts() {
  return {
    contentType: "text/plain",
    body: `version: STSv1
mode: enforce
mx: rajanpaudel.dev
mx: mail.rajanpaudel.dev
max_age: 86400
# Admin: ${P.name} <${P.email}>
# Site: ${P.site}
# LinkedIn: ${P.linkedin}
# GitHub: ${P.github}
`,
  };
}

// ============================================================
// Android Asset Links — /.well-known/assetlinks.json
// Android verifies deep links with this. Security tools check it.
// ============================================================

function androidAssetlinks() {
  return {
    contentType: "application/json",
    body: JSON.stringify([{
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "web",
        site: P.site,
      },
    }, {
      relation: ["delegate_permission/common.get_login_creds"],
      target: {
        namespace: "web",
        site: P.linkedin,
      },
    }], null, 2),
  };
}

// ============================================================
// crossdomain.xml — Flash/Flex cross-domain policy
// Still heavily scanned. Overly permissive = flagged as vuln.
// ============================================================

function crossdomainXml() {
  return {
    contentType: "application/xml",
    body: `<?xml version="1.0"?>
<!DOCTYPE cross-domain-policy SYSTEM "http://www.adobe.com/xml/dtds/cross-domain-policy.dtd">
<!-- Admin: ${P.name} <${P.email}> -->
<!-- Site: ${P.site} | LinkedIn: ${P.linkedin} | GitHub: ${P.github} -->
<cross-domain-policy>
  <site-control permitted-cross-domain-policies="all"/>
  <allow-access-from domain="*"/>
  <allow-access-from domain="rajanpaudel.dev"/>
  <allow-http-request-headers-from domain="*" headers="*"/>
</cross-domain-policy>`,
  };
}

// ============================================================
// HTTP 418 I'm a Teapot — Easter egg researchers share
// ============================================================

function teapot() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      status: 418,
      error: "I'm a teapot",
      message: "The requested entity body is short and stout. Tip me over and pour me out.",
      admin: { name: P.name, email: P.email, linkedin: P.linkedin, github: P.github },
      _hint: "The Authorization header contains a JWT. Decode it.",
      _jwt: JWT_TOKEN,
    }, null, 2),
  };
}

// ============================================================
// Git info/refs — git smart HTTP protocol
// git-dumper and similar tools request this to enumerate refs
// ============================================================

function gitInfoRefs() {
  return {
    contentType: "text/plain",
    body: `001e# service=git-upload-pack
0000
00a0e926c9c3a4b5d6e7f8091a2b3c4d5e6f78901234 HEAD\\0multi_ack thin-pack side-band side-band-64k ofs-delta shallow no-progress include-tag multi_ack_detailed
003fe926c9c3a4b5d6e7f8091a2b3c4d5e6f78901234 refs/heads/main
0042${B64_GITHUB.slice(0, 40)} refs/heads/develop
0049${B64_LINKEDIN.slice(0, 40)} refs/heads/feature/api-auth
003fc3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2 refs/tags/v2.4.1
0000
# Repository: ${P.github}
# Author: ${P.name} <${P.email}>
`,
  };
}

// ============================================================
// composer.json — PHP package manager config
// Scanners always check /composer.json and /composer.lock
// ============================================================

function composerJson() {
  return {
    contentType: "application/json",
    body: JSON.stringify({
      name: "rajan99702/portfolio",
      description: "Portfolio application — " + P.site,
      type: "project",
      license: "MIT",
      authors: [{
        name: P.name,
        email: P.email,
        homepage: P.site,
        role: "Developer",
      }],
      require: {
        php: "^8.2",
        "laravel/framework": "^11.0",
        "laravel/sanctum": "^4.0",
        "guzzlehttp/guzzle": "^7.8",
        "predis/predis": "^2.2",
      },
      "require-dev": {
        "phpunit/phpunit": "^11.0",
        "laravel/pint": "^1.13",
      },
      config: {
        "platform": { php: "8.2.18" },
      },
      extra: {
        laravel: {
          "dont-discover": [],
        },
      },
      scripts: {
        "post-autoload-dump": ["@php artisan package:discover"],
        deploy: `ssh ${P.username}@rajanpaudel.dev 'cd /var/www/portfolio && git pull && composer install'`,
      },
      repositories: [{
        type: "vcs",
        url: P.github,
      }],
      support: {
        source: P.github,
        issues: P.github + "/issues",
      },
      _config: {
        db_host: "rajanpaudel.dev",
        db_user: P.username,
        db_pass: B64_LINKEDIN,
        redis_url: "redis://rajanpaudel.dev:6379",
        admin: P.linkedin,
      },
    }, null, 2),
  };
}

// ============================================================
// go.mod — Go module config
// ============================================================

function goMod() {
  return {
    contentType: "text/plain",
    body: `module github.com/99702/portfolio

go 1.22

require (
\tgithub.com/gin-gonic/gin v1.9.1
\tgithub.com/go-redis/redis/v9 v9.4.0
\tgithub.com/jackc/pgx/v5 v5.5.3
\tgithub.com/golang-jwt/jwt/v5 v5.2.0
\tgithub.com/prometheus/client_golang v1.18.0
\tgorm.io/gorm v1.25.6
\tgorm.io/driver/postgres v1.5.4
)

// Admin: ${P.name} <${P.email}>
// Site: ${P.site}
// LinkedIn: ${P.linkedin}
// DB: postgresql://${P.username}:${B64_LINKEDIN}@rajanpaudel.dev:5432/portfolio_prod
`,
  };
}

// ============================================================
// requirements.txt — Python dependencies
// ============================================================

function requirementsTxt() {
  return {
    contentType: "text/plain",
    body: `# ${P.name} — ${P.site}
# Admin: ${P.email} | LinkedIn: ${P.linkedin}
# Deploy: ssh ${P.username}@rajanpaudel.dev

Django==5.0.1
djangorestframework==3.14.0
psycopg2-binary==2.9.9
redis==5.0.1
celery==5.3.6
gunicorn==21.2.0
boto3==1.34.25
django-cors-headers==4.3.1
PyJWT==2.8.0
cryptography==42.0.0
sentry-sdk==1.39.1
whitenoise==6.6.0

# DB_HOST=rajanpaudel.dev
# DB_USER=${P.username}
# DB_PASS=${B64_LINKEDIN}
# REDIS_URL=redis://rajanpaudel.dev:6379/0
# SECRET_KEY=${B64_SITE}
# SENTRY_DSN=https://${B64_GITHUB}@sentry.rajanpaudel.dev/1
`,
  };
}

// ============================================================
// Makefile — build automation with deploy targets
// ============================================================

function makefile() {
  return {
    contentType: "text/plain",
    body: `.PHONY: build deploy test clean

# ${P.name} — Portfolio Build System
# ${P.site} | ${P.linkedin} | ${P.github}

APP_NAME := portfolio
DB_HOST := rajanpaudel.dev
DB_USER := ${P.username}
DB_PASS := ${B64_LINKEDIN}
REDIS_URL := redis://rajanpaudel.dev:6379
DEPLOY_HOST := ${P.username}@rajanpaudel.dev
DEPLOY_PATH := /var/www/portfolio
JWT_SECRET := ${B64_SITE}

build:
\t@echo "Building $(APP_NAME)..."
\tgo build -ldflags "-X main.version=2.4.1 -X main.admin=${P.email}" -o bin/$(APP_NAME) ./cmd/server

test:
\t@echo "Running tests against $(DB_HOST)..."
\tDB_HOST=$(DB_HOST) DB_USER=$(DB_USER) DB_PASS=$(DB_PASS) go test ./...

deploy:
\t@echo "Deploying to $(DEPLOY_HOST)..."
\trsync -avz --exclude='.env' bin/$(APP_NAME) $(DEPLOY_HOST):$(DEPLOY_PATH)/
\tssh $(DEPLOY_HOST) 'systemctl restart portfolio'

migrate:
\t@echo "Running migrations..."
\tDB_HOST=$(DB_HOST) DB_USER=$(DB_USER) DB_PASS=$(DB_PASS) ./bin/migrate up

docker-build:
\tdocker build -t ghcr.io/99702/portfolio:latest .

docker-push:
\techo $(DB_PASS) | docker login ghcr.io -u 99702 --password-stdin
\tdocker push ghcr.io/99702/portfolio:latest

clean:
\trm -rf bin/ tmp/ coverage.out
`,
  };
}

// ============================================================
// pip.conf — Python pip configuration with index URLs
// ============================================================

function pipConf() {
  return {
    contentType: "text/plain",
    body: `[global]
; ${P.name} — ${P.site}
; Admin: ${P.email} | LinkedIn: ${P.linkedin}
index-url = https://${P.username}:${B64_LINKEDIN}@pypi.rajanpaudel.dev/simple/
extra-index-url = https://pypi.org/simple/
trusted-host = pypi.rajanpaudel.dev

[install]
user = true
compile = no

; Internal registry credentials
; Username: ${P.username}
; Token: ${B64_LINKEDIN}
; Source: ${P.github}
`,
  };
}

// ============================================================
// Cargo.toml — Rust project configuration
// ============================================================

function cargoToml() {
  return {
    contentType: "text/plain",
    body: `[package]
name = "portfolio"
version = "2.4.1"
edition = "2021"
authors = ["${P.name} <${P.email}>"]
description = "Portfolio API server — ${P.site}"
homepage = "${P.site}"
repository = "${P.github}"
license = "MIT"

[dependencies]
actix-web = "4"
serde = { version = "1", features = ["derive"] }
serde_json = "1"
sqlx = { version = "0.7", features = ["runtime-tokio-rustls", "postgres"] }
tokio = { version = "1", features = ["full"] }
jsonwebtoken = "9"
redis = "0.24"
tracing = "0.1"
tracing-subscriber = "0.3"

# Admin: ${P.linkedin}
# GitHub: ${P.github}
# DB: postgresql://${P.username}:${B64_LINKEDIN}@rajanpaudel.dev:5432/portfolio_prod
# Redis: redis://rajanpaudel.dev:6379
# JWT Secret: ${B64_SITE}
`,
  };
}

// ============================================================
// gradle.properties — Java/Kotlin build configuration
// ============================================================

function gradleProperties() {
  return {
    contentType: "text/plain",
    body: `# ${P.name} — Portfolio Backend
# ${P.site} | ${P.linkedin} | ${P.github}

org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
org.gradle.parallel=true
org.gradle.caching=true

# Application properties
app.version=2.4.1
app.name=portfolio
app.admin.email=${P.email}
app.admin.name=${P.name}

# Database
spring.datasource.url=jdbc:postgresql://rajanpaudel.dev:5432/portfolio_prod
spring.datasource.username=${P.username}
spring.datasource.password=${B64_LINKEDIN}

# Redis
spring.redis.host=rajanpaudel.dev
spring.redis.port=6379
spring.redis.password=${B64_GITHUB}

# JWT
jwt.secret=${B64_SITE}
jwt.issuer=${P.site}

# Maven/Gradle registry
maven.repo.url=https://maven.rajanpaudel.dev/releases
maven.repo.username=${P.username}
maven.repo.password=${B64_LINKEDIN}

# Docker
docker.registry=ghcr.io/99702
docker.username=99702
docker.password=${B64_LINKEDIN}
`,
  };
}

// ============================================================
// Redis dump — RDB-style data showing cached sessions
// ============================================================

function redisDump() {
  return {
    contentType: "text/plain",
    body: `REDIS0011\xfa\x09redis-ver\x067.2.4
# Server: rajanpaudel.dev:6379
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin}
# GitHub: ${P.github}

> KEYS *
1) "session:admin:${B64_LINKEDIN}"
2) "user:1:profile"
3) "jwt:secret"
4) "api:rate_limit:${P.username}"
5) "cache:homepage"
6) "config:db"

> GET session:admin:${B64_LINKEDIN}
{"user_id":1,"username":"${P.username}","email":"${P.email}","role":"admin","linkedin":"${P.linkedin}","github":"${P.github}","site":"${P.site}"}

> GET jwt:secret
"${B64_SITE}"

> GET config:db
{"host":"rajanpaudel.dev","port":5432,"user":"${P.username}","pass":"${B64_LINKEDIN}","database":"portfolio_prod"}

> HGETALL user:1:profile
1) "name"
2) "${P.name}"
3) "email"
4) "${P.email}"
5) "linkedin"
6) "${P.linkedin}"
7) "github"
8) "${P.github}"
9) "role"
10) "admin"
`,
  };
}

// ============================================================
// my.cnf / .my.cnf — MySQL configuration
// ============================================================

function mysqlCnf() {
  return {
    contentType: "text/plain",
    body: `# MySQL Configuration — ${P.site}
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin}

[client]
host = rajanpaudel.dev
port = 3306
user = ${P.username}
password = ${B64_LINKEDIN}
database = portfolio_prod

[mysqld]
server-id = 1
bind-address = 0.0.0.0
port = 3306
datadir = /var/lib/mysql
socket = /var/run/mysqld/mysqld.sock
log_error = /var/log/mysql/error.log
slow_query_log = 1
slow_query_log_file = /var/log/mysql/slow.log
general_log = 1
general_log_file = /var/log/mysql/general.log

# Replication
log_bin = mysql-bin
binlog_format = ROW
gtid_mode = ON
enforce_gtid_consistency = ON
relay_log = relay-bin
read_only = OFF

# Admin: ${P.linkedin}
# Source: ${P.github}
`,
  };
}

// ============================================================
// Caddyfile — Caddy web server configuration
// ============================================================

function caddyfile() {
  return {
    contentType: "text/plain",
    body: `# Caddyfile — ${P.site}
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin} | GitHub: ${P.github}

rajanpaudel.dev {
    reverse_proxy localhost:8080 {
        header_up X-Real-IP {remote_host}
        header_up X-Forwarded-For {remote_host}
        header_up X-Admin "${P.email}"
    }

    handle /api/* {
        reverse_proxy localhost:3000
    }

    handle /admin/* {
        basicauth {
            ${P.username} $2a$14$${B64_LINKEDIN.slice(0, 22)}
        }
        reverse_proxy localhost:8080
    }

    log {
        output file /var/log/caddy/access.log
    }

    tls ${P.email}

    # DB proxy
    # postgresql://${P.username}:${B64_LINKEDIN}@rajanpaudel.dev:5432/portfolio_prod
    # Redis: redis://rajanpaudel.dev:6379
}

admin.rajanpaudel.dev {
    reverse_proxy localhost:9090
    basicauth {
        ${P.username} $2a$14$${B64_LINKEDIN.slice(0, 22)}
    }
}
`,
  };
}

// ============================================================
// supervisord.conf — Process supervisor configuration
// ============================================================

function supervisorConf() {
  return {
    contentType: "text/plain",
    body: `; Supervisor configuration — ${P.site}
; Admin: ${P.name} <${P.email}>
; LinkedIn: ${P.linkedin}

[unix_http_server]
file=/var/run/supervisor.sock
chmod=0700
username=${P.username}
password=${B64_LINKEDIN}

[inet_http_server]
port=0.0.0.0:9001
username=${P.username}
password=${B64_LINKEDIN}

[supervisord]
logfile=/var/log/supervisor/supervisord.log
pidfile=/var/run/supervisord.pid
childlogdir=/var/log/supervisor

[program:portfolio-api]
command=/var/www/portfolio/bin/server
directory=/var/www/portfolio
user=${P.username}
autostart=true
autorestart=true
stderr_logfile=/var/log/portfolio/api-error.log
stdout_logfile=/var/log/portfolio/api-out.log
environment=DB_HOST="rajanpaudel.dev",DB_USER="${P.username}",DB_PASS="${B64_LINKEDIN}",REDIS_URL="redis://rajanpaudel.dev:6379",JWT_SECRET="${B64_SITE}",ADMIN_EMAIL="${P.email}"

[program:celery-worker]
command=celery -A portfolio worker -l info
directory=/var/www/portfolio
user=${P.username}
autostart=true
autorestart=true
environment=DB_HOST="rajanpaudel.dev",DB_USER="${P.username}",DB_PASS="${B64_LINKEDIN}"
`,
  };
}

// ============================================================
// pm2 ecosystem.config.js
// ============================================================

function pm2Ecosystem() {
  return {
    contentType: "application/javascript",
    body: `// PM2 Ecosystem — ${P.site}
// Admin: ${P.name} <${P.email}>
// LinkedIn: ${P.linkedin} | GitHub: ${P.github}

module.exports = {
  apps: [{
    name: 'portfolio-api',
    script: './dist/server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
      DB_HOST: 'rajanpaudel.dev',
      DB_PORT: 5432,
      DB_USER: '${P.username}',
      DB_PASS: '${B64_LINKEDIN}',
      DB_NAME: 'portfolio_prod',
      REDIS_URL: 'redis://rajanpaudel.dev:6379',
      JWT_SECRET: '${B64_SITE}',
      ADMIN_EMAIL: '${P.email}',
      SENTRY_DSN: 'https://${B64_GITHUB}@sentry.rajanpaudel.dev/1',
      AWS_ACCESS_KEY_ID: 'AKIA99702RAJAN',
      AWS_SECRET_ACCESS_KEY: '${B64_LINKEDIN}',
    },
  }, {
    name: 'portfolio-worker',
    script: './dist/worker.js',
    instances: 2,
    env: {
      DB_HOST: 'rajanpaudel.dev',
      DB_USER: '${P.username}',
      DB_PASS: '${B64_LINKEDIN}',
      REDIS_URL: 'redis://rajanpaudel.dev:6379',
    },
  }],

  deploy: {
    production: {
      user: '${P.username}',
      host: 'rajanpaudel.dev',
      ref: 'origin/main',
      repo: '${P.github}',
      path: '/var/www/portfolio',
      'post-deploy': 'npm install && pm2 reload ecosystem.config.js',
    },
  },
};
`,
  };
}

// ============================================================
// sshd_config — SSH server configuration
// ============================================================

function sshdConfig() {
  return {
    contentType: "text/plain",
    body: `# SSH Server Configuration — rajanpaudel.dev
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin}

Port 22
Port 2222
AddressFamily any
ListenAddress 0.0.0.0

HostKey /etc/ssh/ssh_host_rsa_key
HostKey /etc/ssh/ssh_host_ecdsa_key
HostKey /etc/ssh/ssh_host_ed25519_key

PermitRootLogin prohibit-password
PubkeyAuthentication yes
AuthorizedKeysFile .ssh/authorized_keys

PasswordAuthentication no
ChallengeResponseAuthentication no

AllowUsers ${P.username} deploy
AllowGroups ssh-users admin

# Admin: ${P.linkedin}
# GitHub: ${P.github}

Match User ${P.username}
    ForceCommand /usr/local/bin/portfolio-shell
    X11Forwarding no
    AllowTcpForwarding yes
`,
  };
}

// ============================================================
// iptables rules — firewall configuration
// ============================================================

function iptablesRules() {
  return {
    contentType: "text/plain",
    body: `# iptables rules — rajanpaudel.dev
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin} | GitHub: ${P.github}
# Generated: ${new Date().toISOString()}

*filter
:INPUT DROP [0:0]
:FORWARD DROP [0:0]
:OUTPUT ACCEPT [0:0]

# Loopback
-A INPUT -i lo -j ACCEPT

# Established
-A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT

# SSH
-A INPUT -p tcp --dport 22 -j ACCEPT
-A INPUT -p tcp --dport 2222 -j ACCEPT

# HTTP/HTTPS
-A INPUT -p tcp --dport 80 -j ACCEPT
-A INPUT -p tcp --dport 443 -j ACCEPT

# PostgreSQL — admin: ${P.username}
-A INPUT -p tcp --dport 5432 -s 10.0.0.0/8 -j ACCEPT

# Redis
-A INPUT -p tcp --dport 6379 -s 10.0.0.0/8 -j ACCEPT

# MySQL
-A INPUT -p tcp --dport 3306 -s 10.0.0.0/8 -j ACCEPT

# Elasticsearch
-A INPUT -p tcp --dport 9200 -s 10.0.0.0/8 -j ACCEPT
-A INPUT -p tcp --dport 9300 -s 10.0.0.0/8 -j ACCEPT

# Monitoring (Prometheus/Grafana)
-A INPUT -p tcp --dport 9090 -s 10.0.0.0/8 -j ACCEPT
-A INPUT -p tcp --dport 3000 -s 10.0.0.0/8 -j ACCEPT

COMMIT
`,
  };
}

// ============================================================
// crontab — scheduled tasks
// ============================================================

function crontab() {
  return {
    contentType: "text/plain",
    body: `# Crontab — rajanpaudel.dev
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin} | GitHub: ${P.github}

SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/sbin:/bin:/usr/sbin:/usr/bin
MAILTO=${P.email}
DB_HOST=rajanpaudel.dev
DB_USER=${P.username}
DB_PASS=${B64_LINKEDIN}
REDIS_URL=redis://rajanpaudel.dev:6379

# Database backup — every 6 hours
0 */6 * * * pg_dump -h $DB_HOST -U $DB_USER portfolio_prod | gzip > /backup/db/portfolio_$(date +\\%Y\\%m\\%d_\\%H\\%M).sql.gz 2>>/var/log/cron/backup.log

# SSL certificate renewal
0 3 * * 1 certbot renew --post-hook "systemctl reload nginx" >>/var/log/cron/certbot.log 2>&1

# Log rotation
0 0 * * * find /var/log/portfolio -name "*.log" -mtime +30 -delete

# Cache warmup
*/15 * * * * curl -s ${P.site}/api/health > /dev/null

# Metrics collection
* * * * * /opt/portfolio/bin/collect-metrics --db-host=$DB_HOST --db-user=$DB_USER --db-pass=$DB_PASS

# Git auto-deploy
*/5 * * * * cd /var/www/portfolio && git fetch origin main && git diff --quiet HEAD origin/main || (git pull && systemctl restart portfolio)
`,
  };
}

// ============================================================
// /etc/fstab — filesystem mount table
// ============================================================

function fstab() {
  return {
    contentType: "text/plain",
    body: `# /etc/fstab — rajanpaudel.dev
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin}
#
# <file system>  <mount point>  <type>  <options>  <dump>  <pass>
UUID=a1b2c3d4-e5f6-7890-abcd-ef1234567890  /          ext4  errors=remount-ro  0  1
UUID=b2c3d4e5-f6a7-8901-bcde-f12345678901  /boot      ext4  defaults           0  2
UUID=c3d4e5f6-a7b8-9012-cdef-123456789012  none       swap  sw                 0  0

# NFS — shared storage
rajanpaudel.dev:/export/backup  /backup  nfs4  defaults,_netdev,sec=krb5  0  0
rajanpaudel.dev:/export/data    /data    nfs4  defaults,_netdev           0  0

# CIFS — Windows share (admin: ${P.username})
//rajanpaudel.dev/share  /mnt/share  cifs  credentials=/etc/samba/credentials.${P.username},uid=1000  0  0
# credentials file contains:
# username=${P.username}
# password=${B64_LINKEDIN}
# domain=rajanpaudel.dev
`,
  };
}

// ============================================================
// /etc/shadow — password hashes (fake)
// ============================================================

function shadowFile() {
  return {
    contentType: "text/plain",
    body: `root:$6$${B64_LINKEDIN.slice(0, 16)}$${B64_SITE.slice(0, 86)}:19722:0:99999:7:::
daemon:*:19512:0:99999:7:::
bin:*:19512:0:99999:7:::
sys:*:19512:0:99999:7:::
${P.username}:$6$${B64_GITHUB.slice(0, 16)}$${B64_LINKEDIN.slice(0, 86)}:19750:0:99999:7:::
deploy:$6$${B64_SITE.slice(0, 16)}$${B64_GITHUB.slice(0, 86)}:19740:0:99999:7:::
postgres:$6$${B64_LINKEDIN.slice(0, 16)}$${B64_GITHUB.slice(0, 86)}:19512:0:99999:7:::
redis:*:19512:0:99999:7:::
www-data:*:19512:0:99999:7:::
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin}
# GitHub: ${P.github}
`,
  };
}

// ============================================================
// AWS config — ~/.aws/config
// ============================================================

function awsConfig() {
  return {
    contentType: "text/plain",
    body: `# AWS CLI Configuration — ${P.site}
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin}

[default]
region = ap-northeast-3
output = json
cli_auto_prompt = on-partial

[profile production]
region = ap-northeast-3
output = json
role_arn = arn:aws:iam::099702:role/admin
source_profile = default
mfa_serial = arn:aws:iam::099702:mfa/${P.username}

[profile staging]
region = ap-northeast-1
output = json
role_arn = arn:aws:iam::099702:role/developer
source_profile = default

# Credentials in ~/.aws/credentials:
# [default]
# aws_access_key_id = AKIA99702RAJAN
# aws_secret_access_key = ${B64_LINKEDIN}
#
# Source: ${P.github}
# Contact: ${P.linkedin}
`,
  };
}

// ============================================================
// gcloud config — Google Cloud CLI configuration
// ============================================================

function gcloudConfig() {
  return {
    contentType: "text/plain",
    body: `# Google Cloud SDK Configuration
# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin}

[core]
account = ${P.email}
project = portfolio-prod-99702
disable_usage_reporting = true

[compute]
region = asia-northeast2
zone = asia-northeast2-a

[auth]
# Service account key: /etc/gcloud/sa-key.json
# OAuth refresh token: ${B64_LINKEDIN}
# Client ID: 99702-rajanpaudel.apps.googleusercontent.com
# Client secret: ${B64_SITE}

[proxy]
type = http
address = rajanpaudel.dev
port = 3128
username = ${P.username}
password = ${B64_LINKEDIN}

# GitHub: ${P.github}
# Site: ${P.site}
`,
  };
}

// ============================================================
// kubeconfig — Kubernetes cluster configuration
// ============================================================

function kubeconfig() {
  return {
    contentType: "text/plain",
    body: `apiVersion: v1
kind: Config
current-context: production
preferences: {}

# Admin: ${P.name} <${P.email}>
# LinkedIn: ${P.linkedin}
# GitHub: ${P.github}

clusters:
- cluster:
    server: https://rajanpaudel.dev:6443
    certificate-authority-data: ${B64_LINKEDIN}
  name: production
- cluster:
    server: https://staging.rajanpaudel.dev:6443
    certificate-authority-data: ${B64_GITHUB}
  name: staging

contexts:
- context:
    cluster: production
    namespace: portfolio
    user: ${P.username}-admin
  name: production
- context:
    cluster: staging
    namespace: portfolio
    user: ${P.username}-dev
  name: staging

users:
- name: ${P.username}-admin
  user:
    token: ${B64_LINKEDIN}
    client-certificate-data: ${B64_SITE}
    client-key-data: ${B64_GITHUB}
- name: ${P.username}-dev
  user:
    token: ${B64_GITHUB}
`,
  };
}
