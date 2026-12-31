---
title: Foire Aux Questions (FAQ)
description: Réponses aux questions fréquentes sur OVH Nexus, les clés API, l'achat automatisé, la tarification et les notifications.
---

### Une clé API OVHcloud est-elle obligatoire pour utiliser OVH Nexus ?

**Non, pas pour la surveillance publique du stock et des SKU.** Dès le déploiement d'OVH Nexus, vous pouvez utiliser la [Matrice de Disponibilité en Direct](/fr/features/availability-matrix/) (avec noms commerciaux, spécifications matérielles et prix mensuels exacts par configuration), la [Veille Publique des Changements SKU](/fr/features/sku-watcher/) et les notifications [Telegram / Email SMTP](/fr/features/notification-center/) (`stock.available`, `sku.changed`) sans clé API OVHcloud.

Une [clé API OVHcloud](/fr/configuration/ovh-api-credentials/) n'est requise que pour les fonctionnalités liées à vos services : [Contrôle des Serveurs Dédiés](/fr/features/dedicated-servers/), [Gestion des VPS Achetés](/fr/features/vps/), [Suivi des Commandes & Livraison](/fr/features/orders-delivery/), [Matrice des Renouvellements](/fr/features/renewals/) et [Achat Automatisé](/fr/features/auto-order-queue/).

---

### L'achat automatisé débite-t-il automatiquement ma carte bancaire ou mon compte PayPal ?

Par défaut, l'[achat automatisé](/fr/features/auto-order-queue/) génère un bon de commande officiel via `/order/cart/{cartId}/checkout` avec `auto_pay=false` et `waive_retractation_period=false` (sauf activation explicite avec [vérification 2FA Sudo](/fr/operations/security/) sur une tâche de file). Cela réserve l'allocation du serveur et vous envoie immédiatement une notification `order.success` via le [Centre de Notifications](/fr/features/notification-center/) contenant le **lien officiel de paiement OVHcloud**, vous permettant de vérifier et de régler la commande dans votre navigateur.

---

### Pourquoi certains nouveaux SKU détectés par la veille SKU n'affichent-ils pas encore de prix ?

Lorsque les ingénieurs d'OVHcloud mettent en baie une toute nouvelle référence de serveur (par exemple `27skle01-v1`) dans `/dedicated/server/datacenter/availabilities`, elle apparaît souvent dans le flux de disponibilité des datacenters avant qu'OVHcloud ne publie son tarif commercial dans `/order/catalog/public/eco` ou `/baremetal`.

Pendant cette phase de pré-lancement, la [Veille Publique des Changements SKU](/fr/features/sku-watcher/) utilise son analyseur déterministe (`internal/catalog`) pour déduire la gamme commerciale (`KS-LE-1`) et les spécifications RAM/stockage, puis affiche automatiquement le prix mensuel dès son ajout au catalogue public.

---

### Puis-je gérer simultanément des comptes OVH Europe (`ovh-eu`), Canada (`ovh-ca`) et US (`ovh-us`) ?

Oui. Vous pouvez enregistrer autant de comptes `ovh-eu`, `ovh-ca` et `ovh-us` que souhaité dans **Comptes API OVH** (voir [Gestion Multi-Comptes](/fr/configuration/multi-account/)) et changer de compte actif en un clic depuis le **sélecteur en pied de barre latérale**.

---

### Comment changer la langue par défaut de l'interface web ?

Définissez `DEFAULT_LOCALE` dans votre fichier `.env` (voir [Variables d'Environnement](/fr/configuration/environment-variables/)) sur `fr` (Français), `en` (English) ou `zh-CN` (简体中文), ou utilisez le sélecteur `EN | FR | 中文` présent sur la page de connexion et dans la barre latérale.

## Guides Associés

- Déployez votre instance en 30 secondes avec [Démarrage Rapide](/fr/getting-started/quick-start/).
- Générez des tokens régionaux pour les fonctionnalités liées au compte dans [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/).
- Consultez la protection 2FA et les réglages de sécurité par défaut dans [Recommandations de Sécurité](/fr/operations/security/).
- Diagnostiquez les erreurs d'exécution ou d'API dans [Journaux & Dépannage](/fr/operations/troubleshooting/).
