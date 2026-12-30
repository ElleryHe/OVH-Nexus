---
title: Commandes & Pipeline de Livraison en Direct
description: Suivez vos commandes OVHcloud, récupérez les liens de paiement et observez les 4 étapes de livraison matérielle.
sidebar:
  label: Commandes & Livraison
---

Une fois qu'une commande est générée (automatiquement par la [file d'achat OVH Nexus](/fr/features/auto-order-queue/) ou manuellement sur le site OVHcloud), l'onglet **Commandes & Livraison** de la page **Compte, Commandes & SSH** (`/account-management?tab=orders`) permet d'en suivre l'avancement en temps réel via `/me/order` à l'aide de vos [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/). (La page **Historique d’Achats** sur `/history` affiche uniquement les enregistrements locaux d'historique d'achats.)

## Synchronisation des Commandes Officielles OVHcloud

Dans l'onglet **Commandes & Livraison** (`/account-management?tab=orders`), cliquez sur **Refresh** pour récupérer les commandes récentes du compte actif :

- **Métadonnées de Commande** : Numéro de commande (`orderId`), date de création, montant TTC (`priceWithTax.text`) et devise.
- **Liens de Paiement & Factures PDF** : Accès direct au bon de commande et au portail de règlement OVHcloud (`url`) pour régler immédiatement une commande en attente de paiement (`unpaid` / `notPaid`).

## Pipeline de Livraison Matérielle en 4 Étapes (`/followUp`)

Pour chaque commande, OVH Nexus interroge `/me/order/{orderId}/followUp` et `/me/order/{orderId}/status` afin d'afficher le pipeline officiel en 4 étapes :

| Étape | Code OVH | Description |
| :--- | :--- | :--- |
| **1. Création** | `CREATING` | Le bon de commande est généré et en attente de règlement ou de validation initiale. |
| **2. Validation** | `VALIDATING` | Vérification du paiement et contrôles anti-fraude par OVHcloud. |
| **3. Livraison** | `DELIVERING` | Allocation du châssis en baie et préparation matérielle dans le datacenter. |
| **4. Installation** | `INSTALLATION` | Vérifications finales du firmware/OS et mise à disposition du serveur sur votre compte. |

Chaque étape affiche son statut en direct (`DONE`, `DOING`, `TODO` ou `ERROR`) ainsi que l'historique détaillé des horodatages renvoyés par l'API.

## Notifications de Livraison (`order.delivered`)

Lorsque l'événement `order.delivered` est activé dans le [Centre de Notifications](/fr/features/notification-center/), OVH Nexus vous envoie automatiquement une alerte Telegram ou Email SMTP dès que le serveur atteint la fin de l'étape `INSTALLATION`.

## Guides Associés

- Configurez les droits API `/me/*` dans [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/).
- Automatisez l'achat dès le retour en stock dans [Approvisionnement Automatisé & File d'Achat](/fr/features/auto-order-queue/).
- Activez les alertes `order.success` et `order.delivered` dans [Centre de Notifications Multi-Canaux](/fr/features/notification-center/).
- Changez de compte actif pour suivre les commandes par région dans [Gestion Multi-Comptes](/fr/configuration/multi-account/).
