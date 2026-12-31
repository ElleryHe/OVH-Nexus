---
title: Démarrage Rapide
description: Déployez OVH Nexus en 30 secondes avec Docker Compose.
---

OVH Nexus est publié sous forme d'image Docker multi-architecture (`linux/amd64` et `linux/arm64`) sur Docker Hub sous le nom `elleryhe/ovh-nexus` — un conteneur `alpine:3.24` durci (~20 Mo) exécutant un binaire statique unique Go 1.27 sur le port `8080`. Au démarrage, son point d'entrée initialise automatiquement `/data` (`0700`) et abaisse les privilèges via `su-exec` vers l'UID/GID non-root `PUID:PGID` (`65532:65532` par défaut).

## Prérequis

- **Docker Engine** 20.10+ et **Docker Compose** v2 (`docker compose`).
- Au moins **128 Mo de RAM** et **256 Mo d'espace disque**.
- Accès HTTPS sortant (`443`) vers les endpoints API OVHcloud (`*.api.ovh.com`, `api.us.ovhcloud.com`), et éventuellement `api.telegram.org` ou votre serveur SMTP pour les notifications sortantes.

## 1. Créer un Répertoire & `.env`

Créez un dossier pour OVH Nexus, puis générez `API_SECRET_KEY` et `DATA_ENCRYPTION_KEY` :

```bash
mkdir -p ovh-nexus/data && cd ovh-nexus

cat > .env << EOF
# Obligatoire : Mot de passe de connexion et clé API locale (au moins 12 caractères)
API_SECRET_KEY=$(openssl rand -hex 24)

# Obligatoire : Clé maîtresse indépendante de chiffrement au repos AES-256-GCM (au moins 16 caractères)
DATA_ENCRYPTION_KEY=$(openssl rand -hex 32)

# Optionnel : Nom d'utilisateur de connexion pour les gestionnaires de mots de passe (par défaut Nexus, sensible à la casse)
ADMIN_USERNAME=Nexus

# Optionnel : Mettre à true derrière un reverse proxy HTTPS
COOKIE_SECURE=false

# Optionnel : Langue par défaut de l'interface (en | fr | zh-CN)
DEFAULT_LOCALE=fr

# Optionnel : Fuseau horaire du conteneur (nom IANA, par défaut UTC)
TZ=UTC

# Optionnel : Niveau de journalisation (DEBUG | INFO | WARNING | ERROR)
LOG_LEVEL=INFO

# Optionnel : IP/CIDR des proxys inverses de confiance pour X-Forwarded-For / X-Real-IP
TRUSTED_PROXIES=

# Optionnel : UID/GID non-root pour /data et su-exec (65532:65532 par défaut)
PUID=65532
PGID=65532
EOF
chmod 600 .env
```

:::caution[Mot de passe robuste, clé de chiffrement & initialisation automatique du volume]
- OVH Nexus vérifie `API_SECRET_KEY` (>= 12 caractères) et `DATA_ENCRYPTION_KEY` (>= 16 caractères, distincte de `API_SECRET_KEY`) au démarrage.
- Aucun `chown` manuel sur `./data` n'est requis : au démarrage, le point d'entrée initialise automatiquement `/data` (`0700`) et abaisse les privilèges via `su-exec` vers `PUID:PGID` (`65532:65532` par défaut, ou votre propre UID/GID Linux non-root). L'exécution sous Kubernetes `runAsNonRoot: true` est également prise en charge nativement.
:::

## 2. Créer `docker-compose.yml`

```yaml
services:
  ovh-nexus:
    image: ${DOCKER_IMAGE:-elleryhe/ovh-nexus:latest}
    container_name: ovh-nexus
    ports:
      - "20000:8080"
    environment:
      - API_SECRET_KEY=${API_SECRET_KEY:?Veuillez définir une clé API_SECRET_KEY robuste dans .env}
      - DATA_ENCRYPTION_KEY=${DATA_ENCRYPTION_KEY:?Veuillez définir une clé DATA_ENCRYPTION_KEY indépendante (min. 16 caractères) dans .env}
      - ADMIN_USERNAME=${ADMIN_USERNAME:-Nexus}
      - COOKIE_SECURE=${COOKIE_SECURE:-false}
      - DEFAULT_LOCALE=${DEFAULT_LOCALE:-fr}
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

:::tip[Durcissement sur VPS Public]
Sur un VPS public placé derrière un reverse proxy HTTPS (Nginx, Caddy ou Traefik), liez le port uniquement à l'interface locale (`"127.0.0.1:20000:8080"`) plutôt qu'à `"20000:8080"` afin de ne pas exposer directement le port `20000` sur Internet. Consultez [Reverse Proxy & HTTPS](/fr/getting-started/reverse-proxy/) pour les exemples complets de configuration.
:::

## 3. Démarrer le Conteneur

```bash
docker compose up -d
```

Vérifiez l'état de santé du service :

```bash
curl -s http://localhost:20000/api/health
# Résultat attendu : {"status":"ok","version":"1.4.4"}
```

## 4. Se Connecter à la Console Web

1. Ouvrez `http://localhost:20000` dans votre navigateur.
2. Saisissez le nom d'utilisateur `Nexus` (ou votre `ADMIN_USERNAME`, sensible à la casse) et la valeur de `API_SECRET_KEY` définie dans votre fichier `.env` (`grep API_SECRET_KEY .env`).
3. Vous pouvez changer la langue (`EN` / `FR` / `中文`) ou le thème (`Système` / `Clair` / `Sombre`) à tout moment depuis l'écran de connexion ou la barre latérale.

## 5. Activer l'Authentification à Deux Facteurs (2FA)

Avant d'ajouter vos clés API OVHcloud ou d'exécuter des opérations critiques sur votre flotte, activez le 2FA TOTP pour déverrouiller les actions protégées :

1. Dans la barre latérale de la console web, ouvrez **Système & Sécurité (`/settings`) → Authentification à Deux Facteurs**.
2. Scannez le QR code (ou saisissez la clé secrète) dans une application d'authentification RFC 6238 (ex. 1Password, Bitwarden, Authy, Google Authenticator) puis saisissez le code à 6 chiffres pour confirmer l'activation.
3. Conservez vos **8 codes de secours à usage unique** hors ligne ou dans votre gestionnaire de mots de passe.

:::caution[Le 2FA est obligatoire avant d'ajouter un compte API OVHcloud]
Tant que le 2FA TOTP n'est pas activé, l'ajout ou la suppression de comptes API OVHcloud (`POST /api/accounts`, `DELETE /api/accounts/{id}`) ainsi que la mise à jour des identifiants (`POST /api/settings`) sont bloqués avec l'erreur `403 TOTP_SETUP_REQUIRED`. Consultez [Recommandations de Sécurité](/fr/operations/security/) pour le modèle complet des niveaux `strict` et `sudo`.
:::

:::tip[Surveillance publique vs configuration des comptes API]
Dès la connexion, vous pouvez utiliser les fonctionnalités publiques — **Matrice de Disponibilité en Direct**, **Veille des Changements SKU**, **abonnements en notification seule du Moniteur de Stock (`/monitor`)** et **Centre de Notifications** — sans activer le 2FA ni configurer de clé API OVHcloud. Pour gérer vos serveurs achetés, suivre vos commandes ou automatiser vos achats (cibles d'achat automatique et file `/queue`), activez d'abord le 2FA TOTP (voir [Recommandations de Sécurité](/fr/operations/security/)) puis ajoutez vos clés dans [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/).
:::

## Prochaines Étapes

- Exposez OVH Nexus en toute sécurité en HTTPS avec Caddy, Nginx ou Cloudflare Tunnel dans [Reverse Proxy & HTTPS](/fr/getting-started/reverse-proxy/).
- Passez en revue les niveaux de vérification 2FA et la liste de contrôle de production dans [Recommandations de Sécurité](/fr/operations/security/).
- Découvrez l'ensemble des options `.env` prises en charge dans [Variables d'Environnement](/fr/configuration/environment-variables/).
- Diagnostiquez les erreurs de démarrage, de cookies ou d'identifiants API dans [Journaux & Dépannage](/fr/operations/troubleshooting/).
