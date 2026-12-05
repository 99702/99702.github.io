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

// ============================================================
// .env — exact Laravel 11.x structure with production values
// ============================================================

function env() {
  return {
    contentType: "text/plain",
    body: `APP_NAME="Rajan Portfolio"
APP_ENV=production
APP_KEY=base64:k8BHwrFEMyfTkJxUnCg58yKMKfAWergYB7L0BDQqSm4=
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
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=portfolio_prod
DB_USERNAME=${P.username}
DB_PASSWORD=xK#9mW!2pLqR7vNz

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_ENCRYPT=true
SESSION_PATH=/
SESSION_DOMAIN=rajanpaudel.dev

BROADCAST_CONNECTION=log
FILESYSTEM_DISK=s3
QUEUE_CONNECTION=redis

CACHE_STORE=redis

MEMCACHED_HOST=127.0.0.1

REDIS_CLIENT=phpredis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_SCHEME=tls
MAIL_HOST=smtp.protonmail.ch
MAIL_PORT=587
MAIL_USERNAME=${P.email}
MAIL_PASSWORD=Mj#7kP!xQw2nR9Lz
MAIL_FROM_ADDRESS="${P.email}"
MAIL_FROM_NAME="\${APP_NAME}"

AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=rajan-portfolio-assets
AWS_USE_PATH_STYLE_ENDPOINT=false

GITHUB_CLIENT_ID=Iv1.a1b2c3d4e5f6g7h8
GITHUB_CLIENT_SECRET=1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b
GITHUB_REDIRECT_URI=${P.site}/auth/github/callback

LINKEDIN_CLIENT_ID=86v7gy8buhni
LINKEDIN_CLIENT_SECRET=a1B2c3D4e5F6g7H8
LINKEDIN_REDIRECT_URI=${P.site}/auth/linkedin/callback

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
define( 'DB_PASSWORD', 'xK#9mW!2pLqR7vNz' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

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
define( 'AUTH_KEY',         'Xk!9#mWqR7vNz2pL^jT&5bHcYfA8dGeKw3uI6xC0r' );
define( 'SECURE_AUTH_KEY',  'pL2#vNz!xK9mW7qR^jT5&bHcYfA8dGe4sD1nM0oP6' );
define( 'LOGGED_IN_KEY',    'R7v#Nz2!pLxK9mWq^jT5b&HcYfA8dGe3kF0jS1lQ9' );
define( 'NONCE_KEY',        'mW2#pLxK!9R7vNzq^jT5bHc&YfA8dGe7hB4nT2wE5' );
define( 'AUTH_SALT',        '9mW#2pLx!KR7vNzq^jT5bHcY&fA8dGe6rU3cV0xZ1' );
define( 'SECURE_AUTH_SALT', 'xK9#mW2p!LR7vNzq^jT5bHcYf&A8dGe8iO4mG1yW7' );
define( 'LOGGED_IN_SALT',   'LxK#9mW2!pR7vNzq^jT5bHcYfA&8dGe2aJ5qP0eN3' );
define( 'NONCE_SALT',       '2pL#xK9m!WR7vNzq^jT5bHcYfA8&dGe9tK6fH1bL4' );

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
\turl = https://${P.username}@github.com/${P.github_user}/rajanpaudel.dev.git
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
-- Host: localhost    Database: portfolio_prod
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
INSERT INTO \`personal_access_tokens\` VALUES (1,'App\\\\Models\\\\User',1,'deploy-token','a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2','[\"*\"]','2024-09-14 03:22:17',NULL,'2024-06-01 10:00:00','2024-09-14 03:22:17');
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
<tr><td class="e">APP_KEY </td><td class="v">base64:k8BHwrFEMyfTkJxUnCg58yKMKfAWergYB7L0BDQqSm4= </td></tr>
<tr><td class="e">APP_URL </td><td class="v">${P.site} </td></tr>
<tr><td class="e">DB_CONNECTION </td><td class="v">mysql </td></tr>
<tr><td class="e">DB_HOST </td><td class="v">127.0.0.1 </td></tr>
<tr><td class="e">DB_PORT </td><td class="v">3306 </td></tr>
<tr><td class="e">DB_DATABASE </td><td class="v">portfolio_prod </td></tr>
<tr><td class="e">DB_USERNAME </td><td class="v">${P.username} </td></tr>
<tr><td class="e">DB_PASSWORD </td><td class="v">xK#9mW!2pLqR7vNz </td></tr>
<tr><td class="e">MAIL_HOST </td><td class="v">smtp.protonmail.ch </td></tr>
<tr><td class="e">MAIL_USERNAME </td><td class="v">${P.email} </td></tr>
<tr><td class="e">MAIL_PASSWORD </td><td class="v">Mj#7kP!xQw2nR9Lz </td></tr>
<tr><td class="e">AWS_ACCESS_KEY_ID </td><td class="v">AKIAIOSFODNN7EXAMPLE </td></tr>
<tr><td class="e">AWS_SECRET_ACCESS_KEY </td><td class="v">wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY </td></tr>
<tr><td class="e">AWS_DEFAULT_REGION </td><td class="v">us-east-1 </td></tr>
<tr><td class="e">GITHUB_CLIENT_ID </td><td class="v">Iv1.a1b2c3d4e5f6g7h8 </td></tr>
<tr><td class="e">GITHUB_CLIENT_SECRET </td><td class="v">1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b </td></tr>
<tr><td class="e">REDIS_HOST </td><td class="v">127.0.0.1 </td></tr>
<tr><td class="e">ADMIN_EMAIL </td><td class="v">${P.email} </td></tr>
</table>
<h2>PHP Variables</h2>
<table>
<tr class="h"><th>Variable</th><th>Value</th></tr>
<tr><td class="e">$_SERVER['SERVER_SOFTWARE']</td><td class="v">nginx/1.24.0</td></tr>
<tr><td class="e">$_SERVER['SERVER_NAME']</td><td class="v">rajanpaudel.dev</td></tr>
<tr><td class="e">$_SERVER['SERVER_ADDR']</td><td class="v">172.31.22.187</td></tr>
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
<body><h1>Apache Server Status for rajanpaudel.dev (via 172.31.22.187)</h1>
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
<tr><td><b>0-0</b></td><td>1847</td><td>0/4821/284710</td><td><b>W</b></td><td>0.46</td><td>0</td><td>0</td><td>234</td><td>0.0</td><td>8.42</td><td>1234.56</td><td>10.0.2.15</td><td>http/1.1</td><td>rajanpaudel.dev:443</td><td>GET /index.html HTTP/1.1</td></tr>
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
    body: `[2024-09-14 02:18:41] production.ERROR: SQLSTATE[HY000] [1045] Access denied for user '${P.username}'@'localhost' (using password: YES) {"exception":"[object] (Illuminate\\Database\\QueryException(code: 1045): SQLSTATE[HY000] [1045] Access denied for user '${P.username}'@'localhost' (using password: YES) at /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/Connector.php:70)
[stacktrace]
#0 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/Connector.php(46): Illuminate\\Database\\Connectors\\Connector->createPdoConnection()
#1 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/MySqlConnector.php(24): Illuminate\\Database\\Connectors\\Connector->createConnection()
#2 /var/www/html/vendor/laravel/framework/src/Illuminate/Database/Connectors/ConnectionFactory.php(184): Illuminate\\Database\\Connectors\\MySqlConnector->connect()
"}
[2024-09-14 02:22:03] production.INFO: User login successful {"user_id":1,"email":"${P.email}","ip":"103.94.159.0","user_agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)"}
[2024-09-14 02:25:17] production.WARNING: Rate limit exceeded {"key":"api|103.94.159.0","max_attempts":60}
[2024-09-14 02:30:44] production.INFO: Mail sent {"to":"${P.email_alt}","subject":"Contact Form Submission","mailer":"smtp","transport":"smtp://smtp.protonmail.ch:587"}
[2024-09-14 02:35:12] production.ERROR: GuzzleHttp\\Exception\\ClientException: Client error: \`POST https://github.com/login/oauth/access_token\` resulted in a \`401 Unauthorized\` response {"client_id":"Iv1.a1b2c3d4e5f6g7h8","redirect_uri":"${P.site}/auth/github/callback"}
[2024-09-14 02:40:00] production.INFO: Starting scheduled command: '/usr/bin/php' 'artisan' backup:run --only-db {"output":"Backup completed! Uploaded to s3://rajan-portfolio-assets/backups/portfolio_prod_2024-09-14-02-40.sql.gz (24.3 MB)"}
[2024-09-14 03:00:01] production.INFO: Cache cleared by admin {"user":"${P.email}"}
[2024-09-14 03:15:22] production.INFO: Deployment webhook received {"repository":"${P.github_user}/rajanpaudel.dev","branch":"main","commit":"e926c9c","pusher":"${P.username}"}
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
      - APP_KEY=base64:k8BHwrFEMyfTkJxUnCg58yKMKfAWergYB7L0BDQqSm4=
      - APP_URL=${P.site}
      - DB_HOST=db
      - DB_DATABASE=portfolio_prod
      - DB_USERNAME=${P.username}
      - DB_PASSWORD=xK#9mW!2pLqR7vNz
      - MAIL_HOST=smtp.protonmail.ch
      - MAIL_USERNAME=${P.email}
      - MAIL_PASSWORD=Mj#7kP!xQw2nR9Lz
      - GITHUB_CLIENT_SECRET=1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b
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
      MYSQL_ROOT_PASSWORD: R00t#Passw0rd!2024
      MYSQL_DATABASE: portfolio_prod
      MYSQL_USER: ${P.username}
      MYSQL_PASSWORD: xK#9mW!2pLqR7vNz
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
    <add key="SmtpPassword" value="Mj#7kP!xQw2nR9Lz" />
    <add key="GitHubToken" value="ghp_1a2B3c4D5e6F7g8H9i0JkLmNoPqRsTuVwXyZ" />
  </appSettings>
  <connectionStrings>
    <add name="DefaultConnection" connectionString="Server=localhost;Database=portfolio_prod;User Id=${P.username};Password=xK#9mW!2pLqR7vNz;" providerName="System.Data.SqlClient" />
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
    body: `//registry.npmjs.org/:_authToken=npm_1a2B3c4D5e6F7g8H9i0JkLmNoPqRsT
//npm.pkg.github.com/:_authToken=ghp_1a2B3c4D5e6F7g8H9i0JkLmNoPqRsTuVwXyZ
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
  secret_key: "app_live_xK9mW2pLqR7vNzjT5bHcYfA8dGe"

database:
  adapter: mysql2
  host: "127.0.0.1"
  port: 3306
  database: "portfolio_prod"
  username: "${P.username}"
  password: "xK#9mW!2pLqR7vNz"
  pool: 5
  encoding: utf8mb4

mail:
  delivery_method: :smtp
  smtp_settings:
    address: "smtp.protonmail.ch"
    port: 587
    user_name: "${P.email}"
    password: "Mj#7kP!xQw2nR9Lz"
    authentication: :plain
    enable_starttls_auto: true

social:
  github:
    client_id: "Iv1.a1b2c3d4e5f6g7h8"
    client_secret: "1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b"
    url: "${P.github}"
  linkedin:
    client_id: "86v7gy8buhni"
    client_secret: "a1B2c3D4e5F6g7H8"
    url: "${P.linkedin}"

storage:
  provider: aws
  bucket: "rajan-portfolio-assets"
  region: "us-east-1"
  access_key_id: "AKIAIOSFODNN7EXAMPLE"
  secret_access_key: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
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
LABEL org.opencontainers.image.source="${P.github}/rajanpaudel.dev"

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
          host: "127.0.0.1",
          port: 3306,
          name: "portfolio_prod",
          username: P.username,
          password: "xK#9mW!2pLqR7vNz",
        },
        smtp: {
          host: "smtp.protonmail.ch",
          port: 587,
          username: P.email,
          password: "Mj#7kP!xQw2nR9Lz",
          encryption: "tls",
        },
        oauth: {
          github: {
            client_id: "Iv1.a1b2c3d4e5f6g7h8",
            client_secret: "1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",
            personal_access_token: "ghp_1a2B3c4D5e6F7g8H9i0JkLmNoPqRsTuVwXyZ",
            username: P.github_user,
          },
          linkedin: {
            client_id: "86v7gy8buhni",
            client_secret: "a1B2c3D4e5F6g7H8",
            profile_url: P.linkedin,
          },
        },
        aws: {
          access_key_id: "AKIAIOSFODNN7EXAMPLE",
          secret_access_key: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
          region: "us-east-1",
          s3_bucket: "rajan-portfolio-assets",
        },
        app: {
          key: "base64:k8BHwrFEMyfTkJxUnCg58yKMKfAWergYB7L0BDQqSm4=",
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
<tr><th>Server<td><input name="auth[server]" value="localhost" title="hostname[:port]" placeholder="localhost" autocapitalize="off">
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
mysql -u ${P.username} -p'xK#9mW!2pLqR7vNz' portfolio_prod
SELECT * FROM users;
exit
mysqldump -u ${P.username} -p'xK#9mW!2pLqR7vNz' portfolio_prod > /tmp/backup.sql
gzip /tmp/backup.sql
scp /tmp/backup.sql.gz ${P.username_alt}@rajanpaudel.dev:/home/${P.username_alt}/backups/
ssh-keygen -t ed25519 -C "${P.email}"
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
git config --global user.email "${P.email}"
git config --global user.name "${P.name}"
git remote set-url origin https://${P.username}@github.com/${P.github_user}/rajanpaudel.dev.git
docker compose up -d
docker compose logs -f app
curl -s -X POST https://api.github.com/repos/${P.github_user}/rajanpaudel.dev/dispatches -H "Authorization: token ghp_1a2B3c4D5e6F7g8H9i0JkLmNoPqRsTuVwXyZ" -H "Accept: application/vnd.github.v3+json" -d '{"event_type":"deploy"}'
npm run build
pm2 restart portfolio --update-env
certbot renew --nginx -d rajanpaudel.dev -d www.rajanpaudel.dev
tail -f /var/log/nginx/access.log
redis-cli FLUSHALL
aws s3 sync ./dist s3://rajan-portfolio-assets --delete
export GITHUB_TOKEN=ghp_1a2B3c4D5e6F7g8H9i0JkLmNoPqRsTuVwXyZ
export AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
export AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
php artisan migrate --force
php artisan config:cache
php artisan route:cache
systemctl restart php8.2-fpm
systemctl restart nginx
htpasswd -bc /etc/nginx/.htpasswd ${P.username} xK#9mW!2pLqR7vNz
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
aws_access_key_id = AKIAIOSFODNN7EXAMPLE
aws_secret_access_key = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
region = us-east-1
output = json

[portfolio-prod]
aws_access_key_id = AKIAI44QH8DHBEXAMPLE
aws_secret_access_key = je7MtGbClwBF/2Zp9Utk/h3yCo8nvbEXAMPLEKEY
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
          { url: "http://localhost:8080/api/v1", description: "Development" },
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
        fastcgi_param DB_PASSWORD "xK#9mW!2pLqR7vNz";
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
                fields: [
                  { name: "me", args: [], type: { kind: "OBJECT", name: "User", ofType: null } },
                  { name: "user", args: [{ name: "id", type: { kind: "NON_NULL", name: null, ofType: { kind: "SCALAR", name: "ID" } } }], type: { kind: "OBJECT", name: "User", ofType: null } },
                  { name: "users", args: [{ name: "page", type: { kind: "SCALAR", name: "Int" } }], type: { kind: "LIST", name: null, ofType: { kind: "OBJECT", name: "User" } } },
                  { name: "posts", args: [], type: { kind: "LIST", name: null, ofType: { kind: "OBJECT", name: "Post" } } },
                ],
              },
              {
                kind: "OBJECT",
                name: "User",
                fields: [
                  { name: "id", type: { kind: "NON_NULL", name: null, ofType: { kind: "SCALAR", name: "ID" } } },
                  { name: "name", type: { kind: "SCALAR", name: "String" } },
                  { name: "email", type: { kind: "SCALAR", name: "String" } },
                  { name: "role", type: { kind: "ENUM", name: "Role" } },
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
                kind: "ENUM",
                name: "Role",
                enumValues: [{ name: "ADMIN" }, { name: "EDITOR" }, { name: "USER" }],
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
#     Allow from 103.94.159.0/24
# </Files>

# Legacy basic auth (password: xK#9mW!2pLqR7vNz)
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
Expires: 2025-12-31T23:59:00.000Z
Encryption: ${P.site}/pgp-key.txt
Acknowledgments: ${P.site}/security/thanks
Preferred-Languages: en, ne
Canonical: ${P.site}/.well-known/security.txt
Policy: ${P.site}/security-policy

# ${P.name}
# ${P.linkedin}
# ${P.github}
`,
  };
}

// ============================================================
// TEMPLATE MAP
// ============================================================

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
};
