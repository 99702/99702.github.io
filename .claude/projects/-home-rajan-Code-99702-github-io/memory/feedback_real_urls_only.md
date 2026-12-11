---
name: Real URLs only in templates
description: Never use fake URLs, ports, IPs, or subdomains in honeypot templates — only exact real profile URLs
type: feedback
---

Every URL in templates must be a real, working URL that leads to Rajan's actual profiles. No exceptions.

**Why:** Fake URLs (127.0.0.1, localhost, rajanpaudel.dev:8080, fake subdomains, .git suffixes, subpaths on github) don't go anywhere. The whole point is that someone finding these files discovers Rajan's real profiles.

**How to apply:**
- Only use these exact URLs: `https://rajanpaudel.dev`, `https://github.com/99702`, `https://linkedin.com/in/rajan99702`, and email addresses
- No ports (`:8080`, `:5432`, `:6379`, etc.)
- No fake subdomains (`vault.rajanpaudel.dev`, `git.rajanpaudel.dev`)
- No subpaths on GitHub (`github.com/99702/something.git`)
- No IP addresses (`127.0.0.1`, `10.x`, `172.x`, `192.168.x`)
- No `localhost`
- For DB hosts, redis hosts, service URLs in configs — use `rajanpaudel.dev` (the real domain), not IPs or fake hostnames
- Always verify after adding/editing templates that every URL leads to a real site
