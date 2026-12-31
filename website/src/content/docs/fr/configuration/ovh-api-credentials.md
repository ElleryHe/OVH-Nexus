---
title: Clés API OVHcloud
description: Comment générer vos App Key, App Secret et Consumer Key OVHcloud pour les régions Europe, Canada et US.
---

Bien que les fonctionnalités publiques ([Matrice de Disponibilité en Direct](/fr/features/availability-matrix/) et [Veille Publique des Changements SKU](/fr/features/sku-watcher/)) fonctionnent sans aucun identifiant OVHcloud, la gestion de votre flotte achetée, le suivi des commandes et l'achat automatisé nécessitent un jeu de clés API OVHcloud (`App Key`, `App Secret` et `Consumer Key`).

## 1. Ouvrir le Générateur de Token Régional

Choisissez la page de création de token correspondant à la région de votre compte OVHcloud :

| Région | Code Endpoint | URL de Création de Token |
| :--- | :--- | :--- |
| **Europe** | `ovh-eu` | `https://eu.api.ovh.com/createToken/` |
| **Canada / Asie-Pacifique** | `ovh-ca` | `https://ca.api.ovh.com/createToken/` |
| **États-Unis** | `ovh-us` | `https://api.us.ovhcloud.com/createToken/` |

## 2. Remplir le Formulaire

1. **Account ID / NIC-handle ou Email** & **Password** : Connectez-vous avec votre compte OVHcloud (et validez votre 2FA).
2. **Script Name** : `OVH Nexus`
3. **Script Description** : `Self-hosted OVH Nexus control and procurement console`
4. **Validity** : Choisissez `Unlimited` (recommandé pour la surveillance continue et le suivi des renouvellements) ou `30 days`.
5. **Rights** : Ajoutez les méthodes HTTP et chemins requis ci-dessous.

## 3. Règles de Permissions Recommandées

### Option A : Fonctionnalités Complètes (Le plus simple)

Si vous utilisez OVH Nexus à la fois pour la commande automatisée et l'administration complète de vos serveurs dédiés et VPS :

| Méthode | Chemin (Path) |
| :--- | :--- |
| `GET` | `/*` |
| `POST` | `/*` |
| `PUT` | `/*` |
| `DELETE` | `/*` |

### Option B : Permissions Restreintes au Moindre Privilège

Si vous souhaitez limiter le token uniquement aux espaces de noms API utilisés par OVH Nexus :

| Groupe de Fonctionnalités | Méthodes | Modèles de Chemin |
| :--- | :--- | :--- |
| **Compte, Commandes & Clés SSH** | `GET`, `POST`, `PUT`, `DELETE` | `/me`, `/me/*` |
| **Panier & Commande Automatisée** | `GET`, `POST`, `PUT`, `DELETE` | `/order/*` |
| **Contrôle des Serveurs Dédiés & IPMI** | `GET`, `POST`, `PUT`, `DELETE` | `/dedicated/server`, `/dedicated/server/*` |
| **Gabarits d'Installation OS** | `GET` | `/dedicated/installationTemplate`, `/dedicated/installationTemplate/*` |
| **Gestion de la Flotte VPS** | `GET`, `POST` | `/vps`, `/vps/*` |
| **Pare-feu IP Edge & Anti-DDoS** | `GET`, `POST`, `PUT`, `DELETE` | `/ip`, `/ip/*` |

## 4. Enregistrer les Clés dans OVH Nexus

:::caution[Prérequis : Activer le 2FA TOTP au préalable]
L'enregistrement, la modification et la suppression des clés API OVHcloud sont protégés par le contrôleur 2FA de niveau `strict`. Avant de cliquer sur **Enregistrer**, assurez-vous que l'**Authentification à Deux Facteurs (2FA)** est activée dans **Système & Sécurité (`/settings`) → Authentification à Deux Facteurs** — sinon la requête échouera avec `403 TOTP_SETUP_REQUIRED`. Chaque enregistrement déclenche une **vérification `strict` par code TOTP à 6 chiffres** (ou code de secours). Voir [Recommandations de Sécurité](/fr/operations/security/) pour plus de détails.
:::

1. Connectez-vous à l'interface web OVH Nexus et vérifiez que le 2FA TOTP est activé dans **Système & Sécurité (`/settings`) → Authentification à Deux Facteurs**.
2. Ouvrez **Comptes API OVH** (`/api-accounts`) dans la barre latérale.
3. Saisissez votre **App Key**, **App Secret** et **Consumer Key**, sélectionnez l'**Endpoint** (`ovh-eu`, `ovh-ca` ou `ovh-us`), et vérifiez la **Zone / Filiale (`zone`)** (ex. `FR`, `IE`, `DE`, `CA`, `SG`, `AU`, `US`) — si vous ne la modifiez pas, OVH Nexus détecte automatiquement votre filiale de facturation (`ovhSubsidiary`) via `/me`.
4. Cliquez sur **Enregistrer le compte** et saisissez un code TOTP à 6 chiffres frais (ou un code de secours) dans la fenêtre de confirmation `strict`. OVH Nexus interroge `/me` pour valider la connexion et résoudre automatiquement votre `customerCode` / `nichandle`, votre alias par défaut et votre filiale de facturation.

## Prochaines Étapes

- Enregistrez et basculez entre plusieurs comptes régionaux dans [Gestion Multi-Comptes](/fr/configuration/multi-account/).
- Passez en revue les niveaux de vérification 2FA et le chiffrement au repos dans [Recommandations de Sécurité](/fr/operations/security/).
- Pilotez vos serveurs bare-metal dans [Contrôle des Serveurs Dédiés](/fr/features/dedicated-servers/).
- Configurez les commandes automatisées lors des réapprovisionnements dans [Approvisionnement Automatisé & File d'Achat](/fr/features/auto-order-queue/).
