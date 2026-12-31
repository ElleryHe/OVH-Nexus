---
title: Quick Start
description: Deploy OVH Nexus in 30 seconds using Docker Compose.
---

OVH Nexus is published as a pre-built multi-architecture Docker image (`linux/amd64` and `linux/arm64`) on Docker Hub at `elleryhe/ovh-nexus`—a hardened ~20 MB `alpine:3.24` container running a single static Go 1.27 binary on port `8080`. On boot, its entrypoint automatically initializes `/data` (`0700`) and drops privileges via `su-exec` to non-root `PUID:PGID` (default `65532:65532`).

## Prerequisites

- **Docker Engine** 20.10+ and **Docker Compose** v2 (`docker compose`).
- At least **128 MB RAM** and **256 MB disk space**.
- Outbound HTTPS (`443`) access to OVHcloud API endpoints (`*.api.ovh.com`, `api.us.ovhcloud.com`), and optionally `api.telegram.org` or your SMTP server for outbound notifications.

## 1. Create a Working Directory & `.env`

Create a directory for OVH Nexus and generate strong keys for `API_SECRET_KEY` and `DATA_ENCRYPTION_KEY`:

```bash
mkdir -p ovh-nexus/data && cd ovh-nexus

cat > .env << EOF
# Required: Console login password & loopback API key (at least 12 characters)
API_SECRET_KEY=$(openssl rand -hex 24)

# Required: Independent master key for AES-256-GCM at-rest secret encryption (at least 16 characters)
DATA_ENCRYPTION_KEY=$(openssl rand -hex 32)

# Optional: Console login username for password manager auto-fill (default Nexus, case-sensitive)
ADMIN_USERNAME=Nexus

# Optional: Set to true when serving behind an HTTPS reverse proxy
COOKIE_SECURE=false

# Optional: Default WebUI locale (en | fr | zh-CN)
DEFAULT_LOCALE=en

# Optional: Container timezone for schedules & notifications (IANA name, default UTC)
TZ=UTC

# Optional: Backend log level (DEBUG | INFO | WARNING | ERROR)
LOG_LEVEL=INFO

# Optional: Comma-separated trusted proxy IPs/CIDRs for X-Forwarded-For / X-Real-IP
TRUSTED_PROXIES=

# Optional: Non-root UID/GID for /data ownership and su-exec privilege drop (default 65532:65532)
PUID=65532
PGID=65532
EOF
chmod 600 .env
```

:::caution[Strong Password, Independent Encryption Key & Automatic Volume Initialization]
- OVH Nexus validates both `API_SECRET_KEY` (>= 12 chars) and `DATA_ENCRYPTION_KEY` (>= 16 chars, must differ from `API_SECRET_KEY`) at startup. If either is missing or weak, the server refuses to start.
- No manual host `chown` on `./data` is required: the container entrypoint automatically creates `/data` (`0700`) and drops privileges in-place via `su-exec` to `PUID:PGID` (`65532:65532` by default, or your own host UID/GID for non-root Linux users). Kubernetes `runAsNonRoot: true` is also supported cleanly when started directly as a non-root UID.
:::

## 2. Create `docker-compose.yml`

```yaml
services:
  ovh-nexus:
    image: ${DOCKER_IMAGE:-elleryhe/ovh-nexus:latest}
    container_name: ovh-nexus
    ports:
      - "20000:8080"
    environment:
      - API_SECRET_KEY=${API_SECRET_KEY:?Please set a strong API_SECRET_KEY (at least 12 characters) in .env}
      - DATA_ENCRYPTION_KEY=${DATA_ENCRYPTION_KEY:?Please set an independent DATA_ENCRYPTION_KEY (at least 16 characters) in .env}
      - ADMIN_USERNAME=${ADMIN_USERNAME:-Nexus}
      - COOKIE_SECURE=${COOKIE_SECURE:-false}
      - DEFAULT_LOCALE=${DEFAULT_LOCALE:-en}
      - TZ=${TZ:-UTC}
      - LOG_LEVEL=${LOG_LEVEL:-INFO}
      - LOG_FORMAT=${LOG_FORMAT:-text}
      - TRUSTED_PROXIES=${TRUSTED_PROXIES:-}
      - SECRET_KEY=${SECRET_KEY:-}
      - CORS_ORIGINS=${CORS_ORIGINS:-}
      - ALLOW_PRIVATE_SMTP=${ALLOW_PRIVATE_SMTP:-false}
      - PUID=${PUID:-65532}
      - PGID=${PGID:-65532}
      - GOMEMLIMIT=${GOMEMLIMIT:-256MiB}
      - GOGC=${GOGC:-50}
    volumes:
      - ./data:/data
    restart: unless-stopped
```

:::tip[Public VPS Hardening]
On a public VPS behind an HTTPS reverse proxy (Nginx, Caddy, or Traefik), bind the port to loopback (`"127.0.0.1:20000:8080"`) instead of `"20000:8080"` so port `20000` is not exposed directly to the public internet. See [Reverse Proxy & HTTPS](/getting-started/reverse-proxy/) for complete proxy configurations.
:::

## 3. Start the Container

```bash
docker compose up -d
```

Verify that the container is healthy:

```bash
curl -s http://localhost:20000/api/health
# Expected output: {"status":"ok","version":"1.4.5"}
```

## 4. Sign In to the Web Console

1. Open `http://localhost:20000` in your browser.
2. Enter username `Nexus` (or your configured `ADMIN_USERNAME`, case-sensitive) and the `API_SECRET_KEY` from your `.env` file (run `grep API_SECRET_KEY .env` to view it).
3. Switch languages (`EN` / `FR` / `中文`) or theme (`System` / `Light` / `Dark`) anytime from the login header or sidebar.

## 5. Enable Two-Factor Authentication (2FA)

Before adding OVHcloud API credentials or running high-risk fleet operations, enable TOTP 2FA to unlock protected actions:

1. In the Web Console sidebar, open **System & Security (`/settings`) → Two-Factor Authentication**.
2. Scan the QR code (or enter the setup secret) in any RFC 6238 authenticator app (e.g., 1Password, Bitwarden, Authy, Google Authenticator) and enter the 6-digit code to confirm enrollment.
3. Save your **8 single-use recovery codes** in a secure offline location or password manager.

:::caution[2FA Is Required Before Adding OVHcloud API Accounts]
Until TOTP 2FA is enabled, saving or deleting OVHcloud API accounts (`POST /api/accounts`, `DELETE /api/accounts/{id}`) and updating API credentials (`POST /api/settings`) are blocked with `403 TOTP_SETUP_REQUIRED`. See [Security Best Practices](/operations/security/) for the full `strict` and `sudo` verification tier model.
:::

:::tip[Public Monitoring vs. API Account Setup]
Immediately after logging in, you can use public monitoring features—**Live Availability Matrix**, **Public SKU Change Watcher**, **Stock Monitor (`/monitor`) notify-only subscriptions**, and **Notification Center**—without enabling 2FA or adding an OVHcloud API key. To manage purchased servers, track orders, or run automated purchases (auto-order targets and `/queue` checkout), enable TOTP 2FA first (see [Security Best Practices](/operations/security/)) and then add your keys in [OVHcloud API Credentials](/configuration/ovh-api-credentials/).
:::

## Next Steps

- Expose OVH Nexus safely over HTTPS with Caddy, Nginx, or Cloudflare Tunnel in [Reverse Proxy & HTTPS](/getting-started/reverse-proxy/).
- Review the 2FA verification tiers and production hardening checklist in [Security Best Practices](/operations/security/).
- Explore all supported `.env` options and tuning flags in [Environment Variables](/configuration/environment-variables/).
- Diagnose startup, cookie, or API credential issues in [Logs & Troubleshooting](/operations/troubleshooting/).
