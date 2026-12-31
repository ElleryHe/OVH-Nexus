---
title: Journal des Modifications (Changelog)
description: Historique des versions et nouveautés d'OVH Nexus.
sidebar:
  label: Journal des Versions
---

:::note[Dernière version : v1.4.5]
Retrouvez les versions officielles et les images Docker multi-architecture sur [GitHub Releases](https://github.com/ElleryHe/OVH-Nexus/releases) et [Docker Hub (`elleryhe/ovh-nexus`)](https://hub.docker.com/r/elleryhe/ovh-nexus).
:::

Toutes les modifications notables d'**OVH Nexus** sont documentées sur cette page selon le format [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et la [Gestion Sémantique de Version (SemVer)](https://semver.org/lang/fr/).

## [1.4.5] - 2026-12-31 — Contraste WCAG AA Mode Clair, Cibles Tactiles 40px, Parité Documentaire & Synchronisation Automatique

### Corrections & Améliorations (Fixed & Improved)

- **Contraste Mode Clair du Tiroir File d'Achat & WCAG AA** :
  - Remplacement des classes `text-white` codées en dur sur le sélecteur de datacenters du tiroir `/queue` par des jetons de thème, calibration de `--ovh-muted` (`#475569`) en mode clair, amélioration des compteurs de filtres et du texte `Annoncé` (`text-amber-800`) pour atteindre WCAG 2.1 AA (`>= 4.5:1`) sur `/availability`, `/queue` et `/monitor`.
- **Ergonomie Mobile, Cibles Tactiles 40px & En-tête Monitor Compact (#73, #74, #75)** :
  - Passage des 6 onglets de cycle de vie sur `/availability` en retour à la ligne automatique sur mobile `390px` afin de garder `Annoncé`, `Prévente` et `Nouveau` visibles (#73).
  - Masquage d'`APINotice` sur `/monitor` et fusion de la carte d'état en une seule barre horizontale avec pastilles KPI en ligne pour afficher les abonnements au-dessus de la ligne de flottaison (#74).
  - Empilement sur deux lignes des tuiles datacenters mobiles dans `QuickMonitorDialog` avec badges compacts `availabilityTiers` et `DCLabel` `inline-block` (#75).
  - Ajout des classes tactiles mobiles `.cyber-action-btn` et `.cyber-icon-btn` (`40×40px`) sur `/queue`, `/monitor`, `/availability` et `APINotice` avec séparation visuelle avant les boutons de suppression.
- **Unification des Badges Secondaires** :
  - Alignement de la pastille d'en-tête `1H` sur `/availability` en émeraude et passage de l'historique `/monitor` aux transitions `AvailabilityBadge` (`oldStatus → status`) avec style neutre Slate/Zinc pour les ruptures.

### Documentation

- **Droits API Moindre Privilège & Parité des Routes de Gestion de Compte (#71, #72, #76)** :
  - Ajout de `PUT /me/*` et `DELETE /dedicated/server/*` aux tableaux Option B des guides d'identifiants EN/FR/ZH-CN (#71).
  - Alignement de 18 guides trilingues et de la FAQ sur les onglets `/account-management` (`ssh`, `orders`, `services`, `vps`), la configuration SKU dans `/notifications` et le sélecteur de compte en pied de barre latérale (#72).
  - Mise à jour des guides démarrage rapide, matrice de disponibilité et file d'achat pour les nouveautés `v1.4.4` (#76) et redirection de `editLink` Starlight vers `develop`.

### Sécurité, Dépendances & Automatisation CI

- **Overrides Zéro Vulnérabilité** : Mise à jour de l'override `minimatch` racine vers `^11.0.25` (`11.0.31`, `GHSA-p9q2-3w37-w9wr`) et ajout de `ws >= 8.23.4` dans `website/package.json` (4 correctifs critiques/élevés `ws`), ramenant `npm audit` à zéro sur la racine et la documentation.
- **Workflows de Synchronisation & Garde `main`** : Ajout de `.github/workflows/sync-main-to-develop.yml` (rétro-fusion automatique via GitHub App après publication Squash) et `.github/workflows/main-pr-guard.yml` (garde sans `checkout` réservant les PR `main` à `develop`), ainsi que mise à jour du modèle de PR et des guides de contribution trilingues.

---

## [1.4.4] - 2026-12-30 — Refonte Ergonomique Achat & Surveillance, Badges WCAG AA, Filiales APAC & Parité Documentaire

### Nouveautés & Améliorations (Added & Improved)

- **Refonte Ergonomique Achat & Surveillance, Contrôles Moteur & Calibration WCAG AA (#68)** :
  - **Matrice de Disponibilité (`/availability`)** : Masquage de la bannière d'API non configurée sur cette vue publique, ajout d'indicateurs KPI en ligne, repli par défaut de la chronologie SKU et compactage des filtres desktop/mobile pour afficher les cartes de stock au-dessus de la ligne de flottaison en `1280×800`.
  - **File d'Achat (`/queue`)** : Réorganisation centrée sur les tâches actives avec pastilles KPI cliquables, cartes de progression à 3 niveaux (barre de progression, compte à rebours de réessai en direct à la seconde, compteur d'échecs explicite) et tiroir latéral de création/édition.
  - **Surveillance de Stock (`/monitor`)** : Ajout du bouton Démarrer/Arrêter le moteur (`POST /api/monitor/start|stop`), découplage de l'état public et des abonnements vis-à-vis de l'authentification API OVH, et distinction claire des états opérationnels (`Auto-Order Armed` / `Notify Only` / `Paused`).
  - **Badges SLA 8 Niveaux, Contraste WCAG AA & Adaptation Mobile** : Extraction de `src/lib/availabilityTiers.ts` et `AvailabilityBadge` (`1H-high`, `1H-low`, `24H`, `72H`, `240H`, `480H`, `Rupture` neutre, `—`), séparation en mode sombre entre `--ovh-accent-solid` (`#2563EB`) et `--ovh-accent-text` (`#60A5FA`), calibration WCAG AA (`>= 4.5:1`) des surcharges claires, ciblage des hauteurs tactiles `40px` sur mobile et correction des débordements `390px` / libellés longs sur `AccountManagementPage`, `ServersPage`, `QuickMonitorDialog`, `MCPGatewayPage` et `Dashboard`.
- **Filiales APAC (`SG` / `AU`) & Détection Automatique de `ovhSubsidiary` (#67)** : Ajout de Singapour (`SG`) et de l'Australie (`AU`) à `ovhclient.SupportedZones()` ainsi qu'au sélecteur de **Comptes API OVH** (`/api-accounts`), et extension de `POST /api/accounts/resolve-info` et `POST /api/accounts` pour exposer et appliquer automatiquement la filiale `/me` (`ovhSubsidiary`) lors de la création d'un compte.
- **Architecture du Portail de Documentation & Parité Trilingue (#63, #64, #65, #66, #67)** :
  - Ajout d'appels à l'action (CTA) et de grilles `LinkCard` cliquables sur les pages d'accueil EN, FR et ZH-CN, ainsi que des sections de liens croisés « Prochaines Étapes / Guides Associés » sur l'ensemble des guides (#65, #66).
  - Documentation du prérequis 2FA TOTP obligatoire (`403 TOTP_SETUP_REQUIRED` / `403 TOTP_STEP_UP_REQUIRED`) dans les guides de démarrage, clés API et dépannage (#64), et synchronisation de `docker-compose.yml` et des variables d'environnement (`SECRET_KEY`, `CORS_ORIGINS`, `ALLOW_PRIVATE_SMTP`) avec les valeurs d'exécution (#63).
  - Ajout du 5e pilier **Passerelle IA MCP** dans la présentation, suppression de la mention figée `v1.3.0` dans les schémas SVG d'architecture, mise à jour des exemples de tags Docker vers `1.4.4`, alignement des libellés WebUI (`Comptes API OVH`, `Système & Sécurité`, sélecteur en pied de barre latérale) et restauration de la parité française (flux de commande non payée MCP en 2 étapes, listes détaillées `strict`/`sudo`, 14 modules `source` de journaux et libellés `sidebar.label` concis).

### Corrections (Fixed)

- **Jetons de thème de la File d'Achat** : Remplacement des classes utilitaires `cyber-*` non définies dans `QueuePage` par des classes de thème valides (#62).
- **Liens de route obsolètes** : Remplacement des références restantes `/ovh-availability` par la route active `/availability` dans la documentation EN, FR et ZH-CN (#67).
- **Échec silencieux Dependabot sur la documentation** : conversion des `overrides` de dépendances directes dans `website/package.json` vers la syntaxe de référence (`"$astro"`, `"$sharp"`) et suppression de l'override obsolète `@napi-rs/wasm-runtime`, débloquant les exécutions hebdomadaires `npm_and_yarn in /website` bloquées par `EOVERRIDE`.

### Dépendances (Dependencies)

- **Backend** : mise à jour de `golang.org/x/crypto` (`v0.62.0`) (#54).
- **WebUI & Outillage Lint** : mise à jour de 6 paquets Radix UI, `@tanstack/react-query` (`5.108.10`), `axios` (`1.23.0`), `lucide-react` (`1.96.0`), `vite` (`8.4.6`) et `typescript-eslint` (`8.77.0`) (#55, #57, #58, #60).
- **Portail de Documentation** : mise à jour de `wrangler` (`4.177.0`), `astro` (`7.5.3`, avec `vite` `8.4.5`), `sharp` (`0.35.6`) et `@astrojs/starlight` (`0.43.4`) (#56, #59).

### CI & Outillage (CI & Tooling)

- **Vérification des `overrides` npm** : ajout d'une étape dans le job CI `Security Audit` garantissant que tout override portant sur une dépendance directe utilise la syntaxe `$<paquet>`.
- **Référentiels de Design System** : ajout des spécifications `DESIGN.md` (WebUI thèmes clair/sombre) et `website/DESIGN.md` (portail de documentation Starlight), et exclusion des fichiers locaux `.stitch/` et `.stitch.json` dans `.gitignore` et `.dockerignore` (#61).

---

## [1.4.3] - 2026-12-20 — Correctifs de Sécurité Go 1.27.5 & Astro/Vite et Audit Sécurité CI

### Sécurité & Dépendances (Security & Dependencies)

- **Correctif de sécurité Go 1.27.5 (Sources & Image Docker)** :
  - Mise à niveau de `server/go.mod` et `Dockerfile` (`golang:1.27.5-alpine`) de Go `1.27.4` vers `1.27.5`, corrigeant 4 vulnérabilités atteignables de la bibliothèque standard (`GO-2026-7052`, `GO-2026-7051`, `GO-2026-7049`, `GO-2026-7038` dans `net/http`, `net/http/httputil` et `encoding/json`) et ramenant `govulncheck` à zéro.
- **Correctif Astro 7.5.2 & Vite sur le Portail de Documentation** :
  - Mise à niveau de `astro` vers `^7.5.2` dans `website/package.json` (faisant passer `vite` de `8.3.6` à `8.4.4`) avec alignement ciblé des overrides `@emnapi` sous `@napi-rs/wasm-runtime` (`2.0.0-beta.3`), résolvant la faille critique du serveur de développement Vite (`GHSA-p4f5-76q4-ffq7`) tout en conservant `astro check` et `npm audit` à zéro.
- **Mises à jour courantes des dépendances** :
  - Backend : `golang.org/x/crypto` (`v0.61.0`) et `golang.org/x/sys` (`v0.51.0`) (#46, #48).
  - WebUI & Outillage Lint : 6 paquets Radix UI, `@tanstack/react-query` (`5.108.7`), `lucide-react` (`1.94.0`), `react-router-dom` (`7.18.8`), `@types/node` (`22.20.8`), `postcss` (`8.5.35`), `typescript-eslint` (`8.75.0`) et `vite` (`8.4.4`) (#47, #49, #52).
  - Documentation : `@astrojs/starlight` (`0.43.3`) et `wrangler` (`4.173.1`) (#50).

### CI & Automatisation Sécurité (CI & Security Automation)

- **Job bloquant Security Audit & Planification Hebdomadaire** :
  - Ajout d'un job parallèle dédié **`Security Audit`** (`security-audit`) dans `.github/workflows/ci.yml` exécutant `npm audit --audit-level=high` (racine et `website/`) ainsi que `govulncheck ./...` (`server/`), accompagné d'un déclencheur hebdomadaire chaque lundi à 02:00 UTC (`cron: "0 2 * * 1"`).
  - Passage de `actions/setup-go` à `go-version-file: server/go.mod` afin de garantir l'alignement strict de la version corrective de Go entre la CI, le développement local et `Dockerfile`.

---

## [1.4.2] - 2026-12-10 — Contrôles TypeScript/Lint en CI, Astro Check & Maintenance des Dépendances

### Sécurité & Dépendances (Security & Dependencies)

- **Mises à jour Backend & WebUI** :
  - Mise à jour de `modernc.org/sqlite` de `v1.63.0` vers `v1.64.0` (#43).
  - Mise à jour des dépendances WebUI (`axios` `1.22.0`, `lucide-react` `1.87.0`, `autoprefixer` `10.7.1`, `vite` `8.4.1`) (#44).
- **Sécurité des Dépendances du Portail de Documentation** :
  - Ajout des `overrides` `css-select` (`>=7.0.0`) et `css-what` (`>=8.1.0`) dans `website/package.json` afin de corriger les avis modérés transitifs de `css-what` (`GHSA-4x64-245j-54h4`, `GHSA-2xp8-p559-r942`, `GHSA-9j36-46c5-8qff`), maintenant `npm audit` à zéro vulnérabilité sur la racine et la documentation.

### CI, Qualité & Outillage (CI, Quality Gates & Tooling)

- **Vérification TypeScript complète & Cliquet ESLint WebUI** :
  - Ajout du script `npm run typecheck` (`tsc -p tsconfig.app.json --noEmit && tsc -p tsconfig.node.json --noEmit`) remplaçant le `tsc --noEmit` racine inopérant à cause des références de projet.
  - Correction de 16 erreurs ESLint réelles (`no-unused-expressions`, `no-empty`, `prefer-const`, et passage à l'import ESM pour `tailwindcss-animate` dans `tailwind.config.ts`), exclusion de `website/**` et `server/**` dans `eslint.config.js`, passage temporaire de `@typescript-eslint/no-explicit-any` en `warn` et verrouillage de `npm run lint` via `--max-warnings 193` avant le nettoyage v1.5.0.
  - Ajout d'un job parallèle dédié **`WebUI Type Check & Lint`** (`webui-quality`) dans `.github/workflows/ci.yml` pour valider types et règles Lint indépendamment du build Vite/SWC et des tests Go.
- **Astro Check, Expérience RSS & Regroupement Dependabot** :
  - Ajout de `@astrojs/check`, `typescript` et `npm run check` (`astro check`) dans `website/`, intégré au job CI `docs-build`.
  - Ajout d'une icône RSS adaptée à la langue active à côté de GitHub dans l'en-tête (`/rss.xml`, `/zh-cn/rss.xml`, `/fr/rss.xml`), suppression de l'encadré redondant d'abonnement RSS dans les pages Changelog et redirection des liens `<item><link>` des flux RSS vers la page GitHub Release du tag correspondant (`https://github.com/ElleryHe/OVH-Nexus/releases/tag/v<version>`).
  - Séparation des outils de lint et de typage dans des groupes Dependabot dédiés (`webui-lint-toolchain` et `docs-check-toolchain`) dans `.github/dependabot.yml` afin d'éviter que des changements de règles ne bloquent les mises à jour runtime.

---

## [1.4.1] - 2026-12-07 — Durcissement Sécurité, Finitions Techniques & SEO Nom de Site Google

### Sécurité & Dépendances (Security & Dependencies)

- **Chaîne d'outils Go & Dépendances Backend** :
  - Mise à niveau de la version minimale Go dans `server/go.mod` de `1.27.1` à `1.27.4` et verrouillage `ENV GOTOOLCHAIN=local` dans `Dockerfile`, corrigeant 12 vulnérabilités atteignables de la bibliothèque standard (`net/http`, HTTP/2, `crypto/tls`, `crypto/x509`, `net/textproto`) pour les compilations depuis les sources et Docker (`govulncheck` à zéro).
  - Mise à jour de `github.com/ovh/go-ovh` vers `v1.10.0` et `modernc.org/sqlite` vers `v1.63.0`.
- **Dépendances WebUI & Portail de Documentation** :
  - Mise à jour des dépendances mineures/correctives WebUI (`vite` `8.4.0`, `@tanstack/react-query` `5.108.4`, `lucide-react` `1.82.0`, `react-router-dom` `7.18.7`, `typescript-eslint` `8.74.0`, etc.) et ajout d'`overrides` ciblés dans `package.json` (`cross-spawn` `^7.1.2`, `glob` `^14.0.7`, `minimatch` `^11.0.10`), ramenant `npm audit` racine et toutes les alertes Dependabot ouvertes à zéro.
  - Mise à jour de `@astrojs/starlight` (`^0.43.2`) et `wrangler` (`^4.171.0`), résolvant la vulnérabilité élevée transitive `miniflare` / `ws` (`GHSA-37g9-w4hg-h9qr`) et ramenant `npm audit` dans `website/` à zéro.
- **Durcissement Authentification, CSRF, Réseau & Configuration** :
  - Liaison stricte du contrôle CSRF aux requêtes réellement authentifiées par cookie (exemptant les appels vérifiés `X-API-Key` en boucle locale et `X-Internal-Token` même en présence d'un cookie expiré) et rejet (`403 CSRF_ORIGIN_REQUIRED`) des mutations cookie dépourvues des trois en-têtes `Origin`/`Sec-Fetch-Site`/`Referer`.
  - Comportement fail-closed de `bumpSessionEpoch` en cas d'erreur d'écriture SQLite et conservation de la fenêtre `SudoUntil` de 5 minutes lors de la régénération des codes de secours 2FA.
  - Filtrage SSRF/DNS-rebinding SMTP via `net.Dialer.Control` (blocage inconditionnel des plages lien-local/métadonnées cloud `169.254.0.0/16` et `fe80::/10` ; blocage par défaut du loopback/RFC1918/CGNAT avec option `ALLOW_PRIVATE_SMTP=true` pour les relais privés auto-hébergés).
  - Refonte de `resolveServerIPv4` avec correspondance de préfixes CIDR `net/netip` et rejet strict `403` lorsque l'IP demandée n'appartient pas au serveur cible.
  - Validation de longueur/robustesse pour la variable optionnelle `SECRET_KEY`, suppression de la confiance par défaut envers `localhost:19999` dans `CORS_ORIGINS`, plafonnement des seaux IP du limiteur d'authentification (`10 000`) et synchronisation de `.env.example`.

### Modifié & Optimisé (Changed & Optimized)

- **Promotions Catalogue, Approvisionnement & Stabilité Runtime** :
  - Score hiérarchique pour `BestPromoMode` privilégiant les remises mensuelles récurrentes face aux remises ponctuelles d'installation, calcul des économies/badges pour les offres à coupon uniquement, invalidation du cache `bm:` lors du rafraîchissement des serveurs, protection `partialOutage` étendue aux pannes du catalogue `vps` et contournement du court-circuit SHA-256 au franchissement des bornes `StartDate`/`EndDate` d'une promotion planifiée.
  - Alignement de la validation HTTP/MCP (`pricingMode`, valeurs négatives/`NaN`/`Inf`), prise en charge rétrocompatible d'un plafond de frais d'installation explicitement fixé à zéro (`maxSetupFee = 0`), suppression du remplissage de `WithTax` avec un montant HT dans `quoteLiveCart`, recyclage par comptage de références de `inflightLocks`, normalisation `filepath.Abs` de l'URI SQLite, ajout de jitter `±20 %` et du support `Retry-After` dans `CallWithRetry`, et attente propre (`sync.WaitGroup`) des workers lors de l'arrêt du serveur.
- **Bouclier MCP, Interface WebUI & SEO Documentation** :
  - Ajout de vérifications de frontières de jetons dans `ScrubText` et correction de la détection d'adresses IPv6 compressées (`::1`, `fe80::`, `2001:db8::/32`) ; ajout d'un délai maximal (`60s`) et d'un plafond de 20 éléments sur les lots JSON-RPC 2.0 de `/api/mcp`.
  - Calcul du TTL local de 12 h du dictionnaire navigateur via `fetchedAt`, isolation par compte actif dans `OrderPromoDebugPanel`, transmission de `promotions` vers `QuickMonitorDialog` sur `MonitorPage` et `OVHAvailabilityPage`, enregistrement du 21e outil (`catalog_promotions`) dans `MCPGatewayPage` avec gestion d'erreur du presse-papiers et traduction complète de la page en anglais, français et chinois simplifié.
  - Injection de JSON-LD Schema.org `WebSite` (`name: "OVH Nexus"`, `alternateName: ["OVH-Nexus", "OVHNexus"]`) et `SoftwareApplication` uniquement sur les trois pages d'accueil (`/`, `/zh-cn/`, `/fr/`), et affinage des balises `<title>`, `og:title` et `og:type="website"`.

---

## [1.4.0] - 2026-11-19 — Refonte Mémoire & Cache (-99 %), Radar des Promotions & Inspecteur Debug, et Intelligence Promo MCP

### Ajouté (Added)

- **Radar des Promotions OVH, Bannière Repliable & Inspecteur Debug à Double Niveau (`/servers`, `GET /api/catalog/promotions`)** :
  - Ajout de `GET /api/catalog/promotions` agrégeant toutes les campagnes promotionnelles actives du catalogue OVHcloud (`promoCode`, `context`, `autoApplied`, `capacities`, `supportedModes`, durées, compte à rebours d'expiration, économie maximale et compteurs de stock par campagne).
  - Prise en charge complète des promotions bi-canal (récurrent + frais d'installation simultanés, ex. `26game01-v4` avec `BF26_OVH_GAME_15OFF` + `BF26_OVH_GAME_15OFF_SETUP`) sans perte de métadonnées.
  - Ajout d'une **bannière de promotions repliable** en haut du catalogue `/servers` avec filtrage en un clic par campagne et modale d'**Inspecteur des Règles & Debug** clarifiant les remises catalogue automatiques (`context="standard"`) par rapport aux coupons panier manuels.
  - Ajout d'un panneau **Debug promo & tarification** dans la fenêtre de commande (décomposition serveur de base vs supplément matériel RAM/stockage, alerte de mode de facturation manqué, garde-fou anti-saisie d'identifiants automatiques dans le champ Coupon et bouton **Tester au panier** en temps réel via un panier éphémère).
- **Intelligence Promo MCP & Boucle de Décision Engagement/Coupon (`21 Outils`)** :
  - Nouvel outil L1 lecture seule sans clé API **`catalog_promotions`** (portant L1 à **12 outils** et le total à **21 outils**), exposant campagnes, modes éligibles, `autoAppliedCodes` et `agentGuidance`.
  - Enrichissement des outils L2 **`order_quote`** (transmis à **`order_create_unpaid`**) et **`queue_add`** avec les paramètres `pricing_mode` (`default`, `upfront12`, `upfront24`), `coupon` et `max_monthly_price` tout en maintenant `auto_pay=false` et `quantity=1` verrouillés en dur.

### Modifié & Optimisé (Changed & Optimized)

- **Réduction de 99 % du Cache Disque & Refonte de l'Empreinte Mémoire Go** :
  - Suppression des fuites mémoire de graphes `map[string]any` (`Service.rawCatalogs`, `Service.vpsCache` et fichiers `vps_*.json` inutilisés).
  - Remplacement de la désérialisation `map[string]any` par un décodage séquentiel en flux `json.NewDecoder` vers des structures Go typées minimales (plafond décompressé porté de `32 MiB` à `128 MiB`, délai HTTP catalogue public `60s`).
  - Ajout d'un **court-circuit SHA-256 sur flux Gzip** avec garde contre les pannes partielles sur les vérifications SKU toutes les 120 secondes : **zéro décodage JSON, zéro reconstruction et zéro écriture disque** lorsque le catalogue est inchangé.
  - Déduplication de `CatalogDictionary` via `PlanAliases`, filtrage des familles de licences logicielles (`application-license`, `distribution-license`) et projection réseau allégée réduisant `GET /api/catalog/dictionary` de **56 Mo à ~0,5 Mo** (rétablissant la mise en cache `localStorage` navigateur).
  - Passage du cache disque au format compressé atomique `.json.gz` (réduisant `/data/cache/` de **~95 Mo à < 1 Mo**) avec purge automatique au démarrage des anciens fichiers `v1`/`v2`/`v3`/`vps_*.json`, et injection par défaut de `GOMEMLIMIT=256MiB` + `GOGC=50` + `debug.FreeOSMemory()` asynchrone régulé.

### Durcissement Sécurité & Fiabilité (Security & Reliability Hardening)

- **Concurrence Catalogue, Atomicité Disque & Règles Promotionnelles** :
  - Suppression des mutations en place de `UpdatedAt` sur les hits SHA-256 via des copies superficielles immuables, persistance des empreintes SHA-256 dans les fichiers `.json.gz` (court-circuit immédiat et protection contre les pannes partielles dès le redémarrage dans `GetBaremetalDictionary` et `buildServerPlans`), séparation du cache bare-metal (`catalog_bmdict_v4_*`) du dictionnaire complet (`catalog_dict_v4_*`), et écritures atomiques via `os.CreateTemp`.
  - Détection explicite des dépassements de taille (`ErrResponseTooLarge`) et vérification CRC32 Gzip, liste blanche des filiales OVH, résolution déterministe des alias, filtrage des promotions expirées/futures/épuisées, séparation de `voucherPromos`, calcul complet de `monthlySavings`/`bestPromoMode` sur les engagements et normalisation mensuelle de `maxSavingsAmount`.
- **Garde-Fous Prix Achat/MCP, Verrous en Vol & Retrait Automatique des Codes Auto-Appliqués** :
  - Revérification stricte du prix mensuel HT et des frais d'installation entre `order_quote` et `order_create_unpaid` (`PRICE_CHANGED_SINCE_QUOTE` au-delà de `+0,01 €`), ajout de `max_setup_fee`, rejet des plafonds `<= 0` et des `pricing_mode` invalides, et distinction entre erreurs transitoires `429`/`5xx` sur coupon (réessai) et rejets permanents (`INVALID_COUPON`).
  - Verrous en vol par configuration (`accountID + planCode + empreinte options/mode/coupon`) avec gestion du joker `any`, et retrait automatique côté frontend/backend des codes de campagnes auto-appliqués avec alerte `WARNING` / toast.
- **Révocation de Session, SSE, Conteneur & Durcissement HTTP** :
  - Révocation immédiate multi-appareils via `session_epoch` persistant et empreinte HMAC `keyFp` de `API_SECRET_KEY` lors de la déconnexion, de l'activation/désactivation 2FA, de la régénération des codes de secours et de la rotation de clé ; flux SSE borné (`10s` par trame, plafond `32` abonnés → `503`, fermeture propre à l'arrêt, masquage URL-encodé).
  - Correction CORS wildcard (`*` sans `Access-Control-Allow-Credentials`), validation CSRF `Origin`/`Sec-Fetch-Site`/`Referer` systématique dès présence du cookie `ovh_session` (seuls `/api/mcp` et les appels programmatiques sans cookie sont exemptés), inspection JSON indépendante du `Content-Type` pour le filtrage 2FA, en-tête HSTS lorsque `COOKIE_SECURE=true`, suppression de `GET /api/servers/{planCode}/price`, limitation 30s par endpoint/zone des rafraîchissements manuels, masquage des chemins hôtes dans `/api/cache/info`, `chown -RP` dans le point d'entrée Docker, PRAGMAs SQLite intégrés au DSN, image builder `golang:1.27.4-alpine`, ainsi que `AbortController` sur les sondes panier, expiration 12h du dictionnaire navigateur, compte à rebours dynamique `endDate` et liens de commande restreints à `https://`.

---

## [1.3.4] - 2026-11-18 — Correctifs de Disposition & Promotions de la Matrice de Stock, Restauration Auto de la Base SKU & Optimisation IA `/llms.txt`

### Ajouté (Added)

- **Flux RSS 2.0 Multilingues du Journal des Modifications (`/rss.xml`, `/feed.xml`, `/zh-cn/rss.xml`, `/fr/rss.xml`)** :
  - Génération automatique à la compilation des flux RSS 2.0 standards en anglais (`/rss.xml` et `/feed.xml`), chinois simplifié (`/zh-cn/rss.xml`) et français (`/fr/rss.xml`) avec notes de version HTML complètes et balises d'auto-découverte `<link rel="alternate" type="application/rss+xml">` dans `<head>`.
- **Standard de Contexte IA & LLM (`/llms.txt` & `/llms-full.txt`)** :
  - Génération automatique à la compilation de `dist/llms.txt` (index structuré conforme à [llmstxt.org](https://llmstxt.org) avec résumé du projet, URL canoniques et points d'entrée multilingues) et `dist/llms-full.txt` (documentation Markdown complète nettoyée en un seul fichier), accompagnée d'en-têtes `text/plain; charset=utf-8` et de règles `Allow: /` explicites dans `robots.txt` pour `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-Web`, `PerplexityBot`, `Google-Extended` et `Applebot-Extended`.
- **Indexation Automatique IndexNow & Protection des Domaines de Prévisualisation** :
  - Ajout de la clé de vérification IndexNow, du script `website/scripts/indexnow.mjs` et du workflow `.github/workflows/docs-indexnow.yml` pour notifier automatiquement `https://api.indexnow.org/indexnow` après chaque déploiement en production.
  - Ajout d'un middleware Cloudflare Worker/Pages (`website/src/worker.ts` et `website/functions/_middleware.ts`), de l'injection `X-Robots-Tag: noindex, nofollow` sur tout domaine différent de `ovh-nexus.ellery.me` (`*.pages.dev`, `*.workers.dev`) et de l'isolation automatique des routes d'archives/anciennes versions (`noindex, follow` + URL canonique récente).

### Corrigé (Fixed)

- **Disposition Anti-Compression de la Matrice de Disponibilité (`/availability`) & Contraste en Mode Clair** :
  - Refonte des lignes de la matrice : le nom du modèle, les badges d'état/promo/génération (`whitespace-nowrap shrink-0`) et le CPU restent alignés à gauche sans retour à la ligne vertical, tandis que le sélecteur de configuration (`sm:w-[260px] lg:w-[300px]`), les frais d'installation, le tarif mensuel et le bouton de surveillance rapide s'alignent proprement à droite.
  - Élargissement des cellules datacenter (`min-w-[116px]` avec drapeau et code `shrink-0 whitespace-nowrap`) pour éliminer la troncature des codes (ex. `SBG` tronqué en `S`) lors de l'affichage du compteur de configurations (`1H-Low · 6 cfg`).
  - Amélioration du contraste des textes de filtres et de badges en mode clair (`text-rose-600`, `text-emerald-700`, `text-amber-700`, `text-purple-700`, `text-cyan-700`) sur `/availability` et `/servers`.
- **Précision du Prix d'Appel par Configuration & Détection des Vraies Promotions (`hasPromo`)** :
  - Correction d'un bogue dans `MergedPlanRow` qui comparait le prix de la configuration la moins chère au prix initial d'une configuration supérieure ou interprétait les modèles sans frais de mise en service (`originalSetupFee === 0`) comme des promotions `FREE SETUP` ; le prix d'appel et le prix barré proviennent désormais strictement de la même configuration la moins chère.
- **Préservation & Auto-Réparation de la Base Initiale SKU (`baseline: true`)** :
  - Correction de `normalizeLoadedSKUs` dans `server/internal/monitor/sku.go` afin de ne jamais écraser les entrées `Baseline: true` existantes, avec migration automatique au démarrage restaurant `Baseline: true` (et vidant `ListedAt`) pour les SKU historiques n'ayant jamais fait l'objet d'un événement `"added"` ou `"replaced"` dans `ChangesJSON`.

---

## [1.3.3] - 2026-11-17 — Connexion Gestionnaire de Mots de Passe (`ADMIN_USERNAME`), Frais d'Installation, Promotions, Engagements Annuels & Codes Promo

### Ajouté (Added)

- **Connexion Console Compatible avec les Gestionnaires de Mots de Passe (`ADMIN_USERNAME`)** :
  - Ajout de la variable d'environnement `ADMIN_USERNAME` (alias compatible `NEXUS_USERNAME`, par défaut `Nexus`, strictement sensible à la casse et vérifiée en temps constant avec `API_SECRET_KEY`) et des champs standards `username` + `current-password` (`autoComplete="on"`) sur le formulaire de connexion pour la saisie automatique par les navigateurs et gestionnaires de mots de passe (1Password, Bitwarden, Mots de passe Apple).
- **Fenêtre Dédiée de Configuration & Commande de Serveur (`/servers`)** :
  - Ajout d'une **Fenêtre de Configuration & Commande de Serveur** dans le Catalogue Serveurs permettant d'inspecter les configurations matérielles (badge `Par défaut`), la tarification mensuelle HT, la disponibilité par datacenter (option **Afficher tout l'inventaire (y compris hors stock)**), les **Options avancées** repliables (Bande passante / vRack), la surveillance rapide, l'ajout à la file d'attente et la commande directe.
- **Affichage des Frais d'Installation (`installation`) avant Commande** :
  - Analyse des frais de mise en service uniques (`capacities: ["installation"]`) et des exonérations promotionnelles sur l'ensemble des modèles et configurations, avec affichage de `setupFee` et du tarif initial barré `originalSetupFee` dans le Catalogue Serveurs (`/servers`), la Matrice de Disponibilité (`/availability`), la Fenêtre de Configuration & Commande et la Surveillance Rapide (`QuickMonitorDialog`).
- **Détection & Filtrage Automatiques des Promotions Catalogue (`promotions`)** :
  - Analyse automatique des promotions OVHcloud actives (remises en pourcentage comme le Black Friday `-20 %` et frais d'installation offerts `FREE SETUP`), affichant le prix remisé avec le prix d'origine barré (`originalMonthlyPrice`), des badges promotionnels (`🔥 -20%`, `🔥 FREE SETUP`) et un onglet de filtre dédié **🔥 Promo** dans `/servers` et `/availability`.
- **Modes d'Engagement Multi-Périodes (`pricingMode` & `duration`)** :
  - Prise en charge de la facturation mensuelle sans engagement (`default` / `P1M`), annuelle prépayée 12 mois (`upfront12` / `P12M`), biennale prépayée 24 mois (`upfront24` / `P24M`) et mensuelle dégressive (`degressivity12` / `degressivity24`) lors de la commande directe, dans les cibles d'achat automatique du moniteur de stock (`targets[]`) et dans la file d'achat (`/queue`).
  - Mise à jour instantanée du total par période, de l'équivalent mensuel HT (`monthlyEquivalentPrice`) et des frais d'installation offerts (`0,00 €` en `upfront12`/`upfront24`), avec évaluation du plafond `maxMonthlyPrice` par rapport à l'équivalent mensuel HT remisé (`periodPrice / intervalMonths`).
- **Prise en Charge des Codes Promo / Coupons (`coupon`) avec Validation Stricte (`INVALID_COUPON`)** :
  - Ajout d'un champ optionnel `coupon` dans la Fenêtre de Configuration & Commande, la Surveillance Rapide et la File d'Achat, appliqué via `POST /order/cart/{cartId}/coupons` avec arrêt immédiat (`400 INVALID_COUPON`, suppression du panier temporaire, journal `WARNING` et alerte `order.failed`) si le code est refusé par OVHcloud afin de ne jamais commander au plein tarif par erreur.

### Modifié (Changed)

- **Grille Modulaire 3 Colonnes à Hauteur Fixe dans le Catalogue Serveurs (`/servers`)** :
  - Refonte du Catalogue Serveurs en une grille de 3 colonnes à hauteur fixe avec disposition modulaire 2×2 des spécifications matérielles (**CPU**, **Mémoire**, **Stockage**, **Bande passante**), ligne dédiée à la disponibilité des datacenters et alignement uniforme des cartes.
- **Identité Visuelle « N » Liquid Glass & Icônes Unifiées** :
  - Unification du logo, des icônes de site (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`) et de la bannière d'aperçu social OpenGraph avec le nouveau design « N » bleu translucide Liquid Glass.

---

## [1.3.2] - 2026-11-17 — État SKU Annoncé & Remplacé, Surveillance Multi-Cibles par Configuration & Interface Compacte

### Ajouté (Added)

- **État de Publication « Annoncé » (`listingState: "announced"`) & Alertes de Mise en Vente (`saleStarted`)** :
  - Identifie les modèles bare-metal déjà publiés avec leur tarif dans les catalogues publics OVHcloud (`eco` / `baremetalServers`) avant l'ouverture de leur flux de disponibilité (tels que les séries limitées `KS-LE`, `RISE-LE` et `SYS-LE`), avec badges et filtres **Annoncé** (`Announced`) dans la Matrice de Disponibilité (`/availability`) et le Catalogue Serveurs (`/servers`).
  - Émet automatiquement un événement `saleStarted: true` et une notification **Mise en vente** dès qu'un modèle `announced` apparaît dans le flux de disponibilité des datacenters.
- **Détection des Remplacements de Version SKU (`replaced`) & Notifications Groupées par Gamme** :
  - Fusionne le retrait d'un ancien `planCode` et l'ajout d'un nouveau au sein de la même gamme matérielle (`Nom + CPU`, ex. `24sys022 -> 24sys02-v3`) en une seule entrée `replaced` (`replacedFrom`), et regroupe les notifications `sku.changed` par sections (**Nouveau**, **Mise en vente**, **Remplacé**, **Retiré**) sous chaque ligne de produit.
  - Enrichissement des outils MCP `catalog_availability` et `catalog_sku_changes` avec `listingState` (`listed` / `announced` / `presale`), `saleStarted` et `replacedFrom`.
- **Point de Terminaison des Configurations par Modèle (`GET /api/catalog/plans/{planCode}/configs`)** :
  - Renvoie la liste fusionnée de la configuration par défaut et des configurations de disponibilité pour tout `planCode`, incluant `configKey` (`mémoire+stockage`), libellés localisés, codes d'options `options`, marqueur `isDefault`, prix mensuel estimé HT (`estimatedMonthlyPrice`), devise et stock par datacenter.
- **Surveillance de Stock Multi-Cibles par Configuration (`targets[]`) & Plafond Mensuel HT (`maxMonthlyPrice`)** :
  - Chaque abonnement de stock (`StockSubscription.targets[]`) peut désormais définir une ou plusieurs cibles associant chacune une configuration précise (`configKey` + `options`, ou `Toute configuration` en mode notification seule), des datacenters, des alertes de stock, l'option `autoOrder`, la quantité (`quantity`) et un **prix mensuel maximum HT (`maxMonthlyPrice`)**.
  - Avant de valider une commande automatique, le montant mensuel récurrent HT du devis panier en direct (hors frais d'installation uniques) est comparé à `maxMonthlyPrice` ; en cas de dépassement (`PRICE_ABOVE_LIMIT`), la commande est bloquée avec un journal `WARNING` et une alerte `order.failed`.

### Modifié (Changed)

- **Matrice de Disponibilité en Direct Compacte (`/availability`)** :
  - Regroupement à **1 ligne par `planCode`** (les variantes régionales distinctes `-sgp`, `-syd`, `-mum` conservant leur propre ligne) avec sélecteur de configuration intégré permettant de basculer entre `Toutes les configurations` (meilleur état de stock et compteur de configs disponibles) et une configuration précise (prix mensuel HT et stock par datacenter).
- **Cartes Compactes Repliables dans le Catalogue Serveurs (`/servers`)** :
  - Nouvelle grille compacte de 3 à 4 cartes par ligne sur ordinateur, repliées par défaut (nom du modèle, CPU, résumé standard sur 1 ligne, prix mensuel d'appel et badges datacenters compacts).
  - À l'ouverture d'une carte, fusion de la configuration par défaut et des configurations optionnelles en **une seule liste sélectionnable** (filtrée par défaut sur le stock disponible avec case à cocher **Afficher tout l'inventaire (y compris hors stock)** et section repliable **Options avancées**), transmettant directement la configuration choisie vers **Ajouter à la file** et **Surveillance rapide**.
- **Veille SKU Bare-Metal Accélérée & Revérification Rapide à 20 s** :
  - Réduction de l'intervalle par défaut de la veille SKU de `600 s` à `120 s` (avec migration automatique de l'ancien défaut `600 s`), isolation du catalogue bare-metal (`GetBaremetalDictionary`) vis-à-vis du catalogue VPS, et ajout d'une revérification dédiée sous ~20 secondes avant de confirmer le retrait d'un SKU manquant.
- **Migration Sécurisée des Anciens Abonnements d'Achat Auto (`needsConfigSelection`)** :
  - Les anciens abonnements de stock sont convertis en cibles de notification « Toute configuration » ; ceux dont `autoOrder` était actif sans configuration explicite mettent l'achat automatique en pause (`needsConfigSelection: true`) et affichent une bannière d'avertissement sur `/monitor` invitant à choisir une configuration et un plafond de prix.

### Corrigé (Fixed)

- **Suppression de la Pollution par Alias dans le Dictionnaire Catalogue & Détection Prévente** :
  - Séparation des `planCode` réels (`RealPlans`) et des clés d'alias de métadonnées (`baseCode`, `product`) dans `CatalogDictionary`, nettoyage silencieux des anciens alias SKU (`24sys02-1g`, `27risele01`) sans fausse alerte de retrait, et rétro-remplissage de `listedAt` à partir de `firstSeen`.
- **Validation Stricte de la Configuration & de la Quantité lors de l'Achat Automatique** :
  - Suppression du repli implicite sur la première configuration disponible lorsqu'aucune option n'était fournie lors d'un achat déclenché par `stock-monitor` (`CONFIG_REQUIRED_FOR_AUTO_ORDER`), et prise en compte effective du paramètre `quantity` lors de la création du panier.

---

## [1.3.1] - 2026-11-17 — Détection des Modèles en Prévente, Surveillance Rapide, Datacenters Trilingues & Améliorations MCP

### Ajouté (Added)

- **Détection & Filtrage des Serveurs en Prévente / Non Listés** :
  - Identifie automatiquement les `planCode` pré-rackés ou en prévente présents dans les flux de disponibilité OVHcloud en direct avant leur publication dans le catalogue public, avec badges **Prévente** (`Presale`), étiquettes de génération matérielle (`2024`–`2027`) et filtre **Prévente uniquement** (`Presale Only`) sur la Matrice de Disponibilité en Direct (`/availability`) et le Catalogue Serveurs (`/servers`).
- **Fenêtre de Surveillance Rapide en Un Clic (`QuickMonitorDialog`)** :
  - Configurez les alertes de stock par datacenter, le filtrage de sous-configurations matérielles et les règles d'achat automatisé directement depuis n'importe quelle ligne de `/availability` ou `/servers`.
- **Dictionnaire Géographique Trilingue des Datacenters** :
  - Ajout des libellés localisés ville, pays et drapeau (`en` / `fr` / `zh-CN`, ex. `BHS (Beauharnois, Canada 🇨🇦)`, ainsi que des badges compacts `🇨🇦 BHS` avec info-bulle au survol) sur l'ensemble des vues WebUI et modèles de notification, incluant la prise en charge du datacenter de Toronto (`TOR` / `ca-east-tor`).
- **Liaison de Source entre Surveillance de Stock & File d'Achat Auto** :
  - Les tâches créées dans la file d'attente par le moniteur de stock enregistrent désormais `source: "stock-monitor"` avec liens de navigation bidirectionnels entre `/monitor` et `/queue`, et déclenchement unifié côté serveur (suppression des appels `quick-order` redondants côté navigateur).
- **Améliorations de la Passerelle MCP** :
  - Ajout des modes de copie **Entrée Serveur Uniquement** (`Server Entry Only`) et **Fichier Complet** (`Full Config File`) avec conseils de fusion JSON sur `/mcp`, ajout de la pagination `offset` et du filtre `presale_only` sur `catalog_availability`, et alignement de `catalog_sku_changes` sur la chronologie réelle de la Veille SKU.

### Corrigé (Fixed)

- **Suivi Silencieux de l'État Initial des SKU (`baseline: true`)** :
  - Les SKU présents lors du premier déploiement sont désormais marqués comme inventaire existant (`baseline: true`) au lieu de nouveaux ajouts, avec suivi distinct des horodatages `presaleSince` et `listedAt` afin que seules les vraies mises en vente post-initialisation et les transitions `presale -> listed` apparaissent comme **Nouveau**.
- **Inférence de Région Panier pour Toronto (`ca-east-tor`)** :
  - Correction de `InferCartRegion` pour associer les datacenters `tor` / `ca-east-tor*` à la région `"canada"`.
- **Dépendances de Sécurité** :
  - Mise à niveau de `golang.org/x/oauth2` vers `v0.38.0` et nettoyage de la dépendance transitive inutilisée `google.golang.org/protobuf` dans `server/go.mod` (`CVE-2025-22868`, `CVE-2024-24786`).

---

## [1.3.0] - Binaire Statique Unique Go 1.27, SQLite WAL & Journaux Structurés SSE

:::caution[Changements Majeurs dans la v1.3.0]
La version `v1.3.0` introduit un binaire statique unique Go (`:8080`), une base SQLite WAL intégrée (`/data/nexus.db` **sans migration automatique** depuis les fichiers JSON `<= v1.2.3`), des notifications purement sortantes et une journalisation `slog` standardisée en anglais. Consultez les **Changements Majeurs** ci-dessous avant toute mise à niveau depuis `<= v1.2.3`.
:::

### Changements Majeurs (Breaking Changes)

- **Port du Conteneur & Volume Unique (`docker-compose.yml`)** :
  - Le port HTTP interne du conteneur passe de `:80` à `:8080` (`ports: ["20000:8080"]`) ; mettez à jour tout mappage ou cible de reverse proxy pointant vers `:80`.
  - Consolidation du stockage dans un volume unique `./data:/data` et suppression des montages séparés `logs`/`cache` ainsi que des anciennes variables `BIND_HOST`, `DEBUG` et `ENABLE_API_KEY_AUTH`.
- **Stockage SQLite WAL Embarqué (`/data/nexus.db` — Répertoire `./data` Propre Requis)** :
  - Remplacement des fichiers JSON autonomes par `/data/nexus.db`. Il n'existe **aucune migration automatique** depuis les fichiers JSON `<= v1.2.3` : la mise à niveau depuis une version antérieure nécessite de partir d'un répertoire `./data` vierge et de reconfigurer la 2FA (TOTP) ainsi que vos comptes API OVHcloud.
- **Centre de Notifications Purement Sortant** :
  - Suppression des routes entrantes de callback Webhook Telegram (`/api/telegram/*`) au profit d'une diffusion uniquement sortante (Telegram Bot API & SMTP) avec liens optionnels `panelUrl`.
- **Journalisation Structurée Standardisée en Anglais** :
  - Remplacement des journaux non structurés localisés par des entrées `slog` en anglais (horodatage UTC RFC3339) avec diffusion temps réel SSE (`/api/logs/stream`).

### Modifié (Changed)

- **Architecture Binaire Statique Unique Go 1.27 (`server/`)** :
  - Compilation en un unique binaire statique Go 1.27 (`CGO_ENABLED=0`) basé sur `net/http`, `chi/v5` et `github.com/ovh/go-ovh` intégrant la SPA React via `//go:embed`.
  - Protection native contre Slowloris et les requêtes excessives (`ReadHeaderTimeout: 5s`, `ReadTimeout: 15s`, `WriteTimeout: 120s`, `IdleTimeout: 60s`, limite `2 Mo`), en-têtes CSP et compression gzip directement sur le port `8080`.
- **Conteneur Minimal Durci (~20 Mo, Point d'Entrée Non-Root `su-exec`, `PUID`/`PGID`)** :
  - `Dockerfile` en 3 étapes (`node:24-alpine` -> `golang:1.27-alpine` -> `alpine:3.24`) intégrant `su-exec` et `/usr/local/bin/docker-entrypoint.sh` pour initialiser automatiquement `/data` (`0700`) et abaisser les privilèges vers `PUID:PGID` (`65532:65532` par défaut, éliminant tout `chown` manuel préalable tout en restant compatible Kubernetes `runAsNonRoot: true`).
  - `docker-compose.yml` simplifié mappant `"20000:8080"` avec un **unique volume persistant `./data:/data`** et variables optionnelles `PUID`/`PGID`.
- **Base SQLite WAL Pure Go (`/data/nexus.db`)** :
  - Consolidation de tous les états (comptes, 2FA TOTP, file d'achat, historique, abonnements stock/VPS, référence SKU, canaux de notification, config/alias/audit MCP et journaux système) dans `/data/nexus.db` (`modernc.org/sqlite`, mode `WAL`, permissions `0700` / `0600`).
  - Chiffrement colonne par colonne `HKDF-SHA256` + `AES-256-GCM` (`enc:v1:...`) pour les clés API, jetons Telegram, mots de passe SMTP et graines TOTP, et hachage `SHA-256` des jetons MCP et codes de secours.
- **Commande Rapide Unifiée & Notifications Uniquement Sortantes** :
  - Standardisation de la commande rapide sur `/api/orders/quick-order` (`auto_pay=false` et `waive_retractation_period=false` par défaut).
  - Simplification du **Centre de Notifications** en répartiteur purement sortant (Telegram Bot API & Email SMTP) avec sélecteur de **Langue de Notification (`locale` : `en`, `fr`, `zh-CN`)** et support complet du fuseau `TZ` (défaut `UTC`).

### Ajouté (Added)

- **Hub `log/slog` Anglais & Console SSE en Direct (`/logs`)** :
  - Émission de journaux structurés en anglais sur 14 modules canoniques (`server`, `http`, `auth`, `totp`, `vault`, `ovh`, `catalog`, `queue`, `stock-monitor`, `vps-monitor`, `sku-watcher`, `fleet`, `notify`, `mcp`) avec masquage automatique des secrets.
  - Tampon circulaire persistant de **10 000 entrées** dans SQLite (`system_logs`), diffusion temps réel **SSE (`GET /api/logs/stream`)** et export **`.jsonl` / `.log`** (`GET /api/logs/export`).
  - Refonte trilingue de `LogsPage.tsx` avec filtres par module/niveau/mot-clé, badges d'attributs et horodatages au fuseau local du navigateur.
- **Extraction d'IP Compatible Proxy (`TRUSTED_PROXIES`) & Fuseau Horaire (`TZ`)** :
  - Liste blanche IP/CIDR pour valider `X-Forwarded-For` / `X-Real-IP` uniquement depuis les proxys de confiance et configuration de `TZ`.

---

## [1.2.3] - Correctif d'Affichage Responsive, Configuration API Initiale, Synchronisation 2FA & SEO

### Corrigé (Fixed)

- **Sélecteurs Tailwind CSS v3 & Navigation Latérale** :
  - Verrouillage de `"postcss-selector-parser": "^6.1.6"` dans `package.json` pour restaurer les sélecteurs responsives (`lg:block`, `md:flex-row`) et ajout d'une barre supérieure dédiée sous `1024px`.
- **Parcours Initial des Comptes API OVH (`/api-accounts`)** :
  - Ajout de **Comptes API OVH** dans le menu latéral, redirection directe de la bannière d'accueil vers `/api-accounts` avec bouton de fermeture rapide, et rappel explicite d'activation 2FA.
- **Synchronisation d'État 2FA (TOTP)** :
  - Harmonisation du champ `totpEnabled` et des messages d'erreur sur `/api/auth/totp/*` pour refléter immédiatement l'activation du 2FA dans l'interface.

### Ajouté (Added)

- **SEO du Portail Documentaire (`robots.txt` & `sitemap.xml`)** :
  - Génération directe de `/sitemap.xml` et `/sitemap-index.xml` avec balises `<lastmod>` et `hreflang="x-default"`, optimisation de `robots.txt` et ajout de l'aperçu social OpenGraph (`og-image.jpg`).

---

## [1.2.2] - Mise à Jour des Dépendances & Gouvernance Dependabot

### Modifié (Changed)

- Mise à niveau des dépendances de sécurité et du portail de documentation (`@astrojs/starlight@^0.42.11` dans `website/package.json`).
- Renforcement des règles `ignore` dans `.github/dependabot.yml` (`/` et `/website`) pour verrouiller les versions majeures de `react` / `react-dom` (`<19.0.0`), `tailwindcss` (`<4.0.0`) et `recharts` (`<3.0.0`), tout en filtrant les mises à jour `semver-major` automatiques non liées à la sécurité.

---

## [1.2.1] - Chiffrement au Repos AES-256-GCM, 2FA TOTP, Droit de Rétractation UE 14 Jours & Node 24 LTS

### Sécurité (Security)

- **Chiffrement des Secrets au Repos (`DATA_ENCRYPTION_KEY`)** :
  - Ajout d'une variable d'environnement obligatoire et indépendante `DATA_ENCRYPTION_KEY` (`>= 16` caractères, arrêt immédiat au démarrage si absente, faible ou identique à `API_SECRET_KEY`).
  - Chiffrement de tous les secrets stockés sur disque (`appKey`, `appSecret`, `consumerKey`, jetons Telegram, mots de passe SMTP, graines TOTP et clés de session) via `HKDF-SHA256` + `AES-256-GCM` (`enc:v1:<nonce>:<ciphertext>`).
  - Stockage irréversible des jetons MCP sous forme d'empreinte `SHA-256` (`tokenHash`) et aperçu masqué (`maskedToken`).
- **Authentification à Deux Facteurs TOTP (RFC 6238) & Contrôle d'Accès par Niveau** :
  - Prise en charge native du 2FA TOTP RFC 6238 avec QR code hors ligne, protection anti-rejeu de 30 secondes et 8 codes de récupération à usage unique (`XXXX-XXXX`).
  - **Lorsque le 2FA n'est pas activé, toutes les opérations à haut risque renvoient `403 TOTP_SETUP_REQUIRED` et le niveau MCP `L3` (`operations`) est verrouillé sur `false`**.
  - Vérification à deux niveaux : niveau `strict` (code TOTP frais requis à chaque appel pour réinstallation OS, résiliation, transfert de propriété, modification des clés API, désactivation 2FA) et niveau `sudo` (fenêtre de 5 minutes pour redémarrage serveur/VPS, mode rescue, console IPMI, pare-feu, configuration MCP et activation de `auto_pay` / `waive_retractation_period`).
- **Protection du Droit de Rétractation UE de 14 Jours (`waiveRetractationPeriod` & `auto_pay`)** :
  - Passage de `waiveRetractationPeriod` à `false` par défaut afin de préserver le droit légal de rétractation européen de 14 jours, avec interrupteurs dédiés par tâche dans l'interface web.

### Modifié (Changed)

- Mise à niveau des images de base Docker et de la CI vers **Node 24 LTS (`node:24-alpine`)**, ainsi que des GitHub Actions (`actions/setup-node@v7`, `docker/setup-buildx-action@v4`, `peter-evans/dockerhub-description@v5`) et dépendances npm.

---

## [1.2.0] - Passerelle IA MCP, Bouclier de Confidentialité & Commandes Non Payées

### Ajouté (Added)

- **Passerelle Model Context Protocol (MCP) Streamable HTTP (`/api/mcp`)** :
  - Point de terminaison JSON-RPC 2.0 intégré inspiré d'`ovh/ovhcloud-cli`, désactivé par défaut et authentifié par un jeton Bearer isolé (`nxs_mcp_...`) avec protection anti-brute-force.
  - **20 Outils MCP répartis sur 3 niveaux de permissions configurables** :
    - `L1 Lecture Seule` (`11 outils`) : Profils de comptes pseudonymisés, serveurs dédiés, VPS, pare-feu IP Edge, échéances d'expiration, suivi des commandes, disponibilité temps réel et changements de SKU.
    - `L2 Commande Non Payée` (`5 outils`) : Devis et création de commande non payée en 2 étapes (`order_quote` → `order_create_unpaid`), file d'attente et alertes de stock.
    - `L3 Opérations Réversibles` (`4 outils`) : Redémarrage matériel serveur dédié/VPS, réinitialisation IPMI et règles du pare-feu IP Edge / Anti-DDoS.
  - **Lignes Rouges Financières & Destructives Verrouillées en Dur (L4)** :
    - Verrouillage inconditionnel de `auto_pay = false` et `quantity = 1` dans le code, quota horaire de commandes, et blocage permanent de la réinstallation d'OS, de la résiliation de service et des clés SSH/API.
- **Bouclier de Confidentialité Bidirectionnel (`Mode Équilibré`)** :
  - Pseudonymisation persistante des comptes (`acct-01`), serveurs dédiés (`bm-01`), VPS (`vps-01`), IP publiques (`ip-01`, `*.*.*.42`) et commandes (`ord-01`), avec suppression des liens de paiement contenant `orderPassword`.
- **Console WebUI Passerelle IA MCP (`/mcp`) & Audit (`mcp.action`)** :
  - Nouvelle page dédiée avec gestion des jetons, liste blanche multi-comptes, générateur de configuration client (Claude Code, Claude Desktop, Cursor, Antigravity), table des alias et alertes `mcp.action` dans le Centre de Notifications.

---

## [1.1.1] - Correctif de Sécurité des Dépendances de Test

### Sécurité (Security)

- Correction de l'avis de sécurité amont `CVE-2025-71176` (`GHSA-6w46-j5rx-g56g`).

---

## [1.1.0] - Durcissement des Dépendances, Schémas d'Architecture & Améliorations Documentaires

### Sécurité (Security)

- **Arbre de Dépendances Sans Vulnérabilité (`0 vulnerabilities`)** :
  - Mise à jour de `react-router-dom` (`>= 7.18.5`) et `vite` (`>= 8.3.6`) dans la console principale, ainsi que de `astro` (`>= 7.4.7`), `@astrojs/starlight` (`>= 0.42.10`) et `sharp` (`>= 0.35.5`) dans le site de documentation `website/`.
  - Ajout de règles npm `overrides` (`esbuild >= 0.28.1`, `glob >= 14.0.2`, `minimatch >= 11.0.1`, `postcss-selector-parser >= 6.1.5`, `zod >= 4.6.6`), corrigeant l'ensemble des 31 alertes GitHub Dependabot.

### Ajouté (Added)

- **Schémas d'Architecture Trilingues** :
  - Ajout des diagrammes d'architecture haute résolution localisés sur la page de présentation.
- **Pied de Page d'Accueil & Liens Externes** :
  - Ajout d'un pied de page dynamique (`© <Année> OVH-Nexus · AGPL-3.0`) sur la page d'accueil de la documentation et ouverture automatique des liens externes dans un nouvel onglet (`target="_blank"`).

### Modifié (Changed)

- **Build Docker Node 22 LTS & Démarrage Rapide Autonome** :
  - Passage de l'étape `frontend-builder` du `Dockerfile` de `node:18-alpine` à `node:22-alpine` (LTS).
  - Enrichissement du Démarrage Rapide dans `README.md`, `docs/README.fr.md` et `docs/README.zh-CN.md` avec un fichier `docker-compose.yml` complet prêt à l'emploi sans cloner le dépôt.
  - Correction des icônes de cartes Starlight (`telegram` et `padlock`) sur la page d'accueil.

---

## [1.0.1] - Site de Documentation & Optimisation CI/CD

### Ajouté (Added)

- **Site de Documentation Officiel (`website/`)** :
  - Création d'un site de documentation trilingue (`en`, `fr`, `zh-CN`) complet propulsé par **Astro Starlight** et la recherche statique hors ligne **Pagefind** sur 69 pages (`https://ovh-nexus.ellery.me`).
  - Configuration du déploiement **Cloudflare Workers** purement statique (`wrangler.jsonc`, `workers_dev: false`, `preview_urls: false`) avec en-têtes de sécurité CSP stricts (`_headers`).

### Modifié (Changed)

- **Présentation du Dépôt & Déclencheurs CI** :
  - Simplification de `README.md`, `docs/README.fr.md` et `docs/README.zh-CN.md` avec démarrage rapide en 30 secondes et liens vers la documentation.
  - Ajout de filtres `paths-ignore` dans `.github/workflows/dockerhub.yml` et exclusion de `website/` dans `.dockerignore` afin que les modifications documentaires ne déclenchent pas de reconstruction d'image Docker.

---

## [1.0.0] - Première Version Publique

### Ajouté (Added)

- **Contrôle de la Flotte de Serveurs Dédiés & VPS, Commandes, Matrice de Disponibilité, Veille SKU & Notifications** :
  - Première version publique unifiant la gestion matérielle, les graphiques MRTG, IPMI/KVM, la réinstallation OS, le pare-feu IP Edge, le suivi de livraison en 4 étapes, les renouvellements, la tarification exacte par FQN, la veille SKU et les alertes Telegram / Email SMTP en interface trilingue (`en`, `fr`, `zh-CN`).
