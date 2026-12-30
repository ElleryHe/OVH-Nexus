---
title: Gestion Multi-Comptes
description: Gérez plusieurs comptes OVHcloud sur les régions Europe, Canada/APAC et US depuis une seule console.
---

OVH Nexus permet d'enregistrer et de basculer instantanément entre plusieurs comptes OVHcloud (`ovh-eu`, `ovh-ca`, `ovh-us`) sans redémarrer le conteneur ni déployer plusieurs instances.

## Fonctionnement de l'Isolation Multi-Comptes

- **Registre de Comptes Persistant (`/data/nexus.db` · `ovh_accounts`)** : Stocke l'alias de chaque compte, son endpoint (`ovh-eu`, `ovh-ca`, `ovh-us`), sa filiale (`FR`, `IE`, `CA`, `SG`, `AU`, `US`, etc.) et ses [clés API OVHcloud](/fr/configuration/ovh-api-credentials/) chiffrées via `AES-256-GCM` dans la base SQLite WAL (`0600`, voir [Persistance des Données & Sauvegarde](/fr/configuration/data-persistence/)).
- **Sélection par Requête (`X-OVH-Account`)** : Lorsque vous changez de compte actif depuis le **sélecteur en pied de barre latérale** ou sur la page **Comptes API OVH (`/api-accounts`)**, le frontend joint l'en-tête `X-OVH-Account: <account-id>` aux requêtes API afin que les opérations sur les serveurs, les réinstallations OS et les commandes s'exécutent sur le compte sélectionné.
- **Isolation du Cache par Compte** : Les listes de serveurs dédiés et leurs métadonnées sont mises en cache séparément par identifiant de compte, évitant tout mélange de flotte lors du changement de compte.

## Ajouter et Basculer entre les Comptes

:::caution[2FA obligatoire et vérification `strict` requise]
L'ajout, la modification ou la suppression de comptes API OVHcloud exige l'activation préalable de l'**Authentification à Deux Facteurs (2FA)** dans **Système & Sécurité (`/settings`) → Authentification à Deux Facteurs** (sinon les modifications échouent avec `403 TOTP_SETUP_REQUIRED`). Chaque création, mise à jour d'identifiants ou suppression de compte relève du niveau `strict` et exige un code TOTP à 6 chiffres frais (ou un code de secours). Consultez [Recommandations de Sécurité](/fr/operations/security/) pour le modèle complet des niveaux 2FA.
:::

1. Ouvrez **Comptes API OVH** (`/api-accounts`) dans la barre latérale.
2. Dans le formulaire d'identifiants, renseignez :
   - **Alias du compte** (optionnel, ex. `Production EU (FR)`, `APAC Singapour (CA-SG)`, `US Hillsboro` — utilise par défaut votre email OVH ou `customerCode`).
   - **App Key**, **App Secret** et **Consumer Key**.
   - **Endpoint** : `ovh-eu`, `ovh-ca` ou `ovh-us`.
   - **Zone / Filiale** : détectée automatiquement depuis `/me` (`ovhSubsidiary`, y compris APAC `SG` et `AU`) si laissée inchangée, ou choisie manuellement dans la liste.
3. Cliquez sur **Enregistrer le compte** puis validez la vérification `strict` à 6 chiffres (TOTP). OVH Nexus contrôle les clés auprès de `/me` et renseigne automatiquement votre `customerCode` / `nichandle`, votre alias par défaut et votre code filiale (`ovhSubsidiary`).
4. Définissez le compte souhaité comme **Compte par défaut** — les tâches de fond qui ne spécifient pas d'identifiant de compte explicite utiliseront ce compte par défaut.

## Filiale (`zone`) et Devise de Tarification

Chaque compte OVHcloud est rattaché à une filiale `ovhSubsidiary` (enregistrée sous `zone`, comme `FR`, `IE`, `DE`, `GB`, `CA`, `SG`, `AU`, `US`). OVH Nexus utilise ce code pour :

- Créer les paniers d'achat (`/order/cart`) lors des commandes automatisées ou manuelles.
- Récupérer la tarification mensuelle exacte par configuration depuis `/order/catalog/public/eco` et `/order/catalog/public/baremetal` dans la devise native de votre compte (`€`, `$`, `£`, `A$`, `S$`).

## Guides Associés

- Générez vos identifiants régionaux App Key, App Secret et Consumer Key dans [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/).
- Découvrez le stockage chiffré et la sauvegarde de la base dans [Persistance des Données & Sauvegarde](/fr/configuration/data-persistence/).
- Consultez les exigences 2FA de niveau `strict` pour les comptes dans [Recommandations de Sécurité](/fr/operations/security/).
- Suivez les dates d'expiration sur l'ensemble de vos comptes dans [Matrice d'Expiration & Renouvellement des Services](/fr/features/renewals/).
