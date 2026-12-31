---
title: Flotte VPS & Surveillance de Stock
description: Gérez vos instances VPS OVHcloud achetées et surveillez la disponibilité des nouvelles gammes VPS.
---

OVH Nexus couvre l'ensemble du cycle de vie des Serveurs Privés Virtuels (VPS) OVHcloud : **la gestion quotidienne de vos VPS achetés** et **la surveillance de disponibilité du catalogue VPS public**.

## Gestion des VPS Achetés (`/vps`)

Ouvrez l'onglet **Flotte VPS** de la page **Compte, Commandes & SSH** (`/account-management?tab=vps`, également accessible via **VPS & Services Cloud** dans la barre latérale ; nécessite des [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/) configurées) pour inspecter toutes les instances renvoyées par `/vps` :

- **Vue d'Ensemble de l'Instance** : Nom de service (`vps-xxxx.vps.ovh.net`), nom d'affichage personnalisé, offre commerciale (`VPS-1`, `VPS-2`, `Elite`, `Comfort`, `Essential`, `Starter`) et zone datacenter (`GRA`, `SBG`, `BHS`, `WAW`, `FRA`, `LON`, `SGP`, `SYD`).
- **Ressources Allouées** : Nombre de vCores, mémoire RAM (Go) et espace disque NVMe/SSD.
- **Réseau & Cycle de Vie** : Adresses IPv4 et IPv6 principales (`/vps/{serviceName}/ips`), état courant (`running`, `stopped`, `rebooting`, `installing`, `maintenance`), date de création, date d'expiration et mode de renouvellement.
- **Redémarrage en Un Clic** : Déclenchez un redémarrage immédiat au niveau de l'hyperviseur via `POST /vps/{serviceName}/reboot`.

## Surveillance du Stock Public VPS

La page autonome **Moniteur VPS** (`/vps-monitor`, sans onglets) permet de suivre sans clé API la disponibilité des offres VPS publiques OVHcloud (`/order/catalog/public/vps`) :

- Visualisez quelles zones géographiques disposent actuellement de stock (`available` vs `out-of-stock`) pour chaque `planCode` VPS.
- Créez des abonnements de surveillance (persistés dans `/data/nexus.db` · `vps_subscriptions`, voir [Persistance des Données & Sauvegarde](/fr/configuration/data-persistence/)) afin qu'OVH Nexus vérifie périodiquement les offres choisies en tâche de fond et envoie une alerte via le [Centre de Notifications](/fr/features/notification-center/) dès le retour en stock.

## Guides Associés

- Configurez vos clés API régionales pour piloter vos VPS achetés dans [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/).
- Gérez vos flottes VPS sur plusieurs régions dans [Gestion Multi-Comptes](/fr/configuration/multi-account/).
- Configurez les alertes Telegram ou SMTP de retour en stock dans [Centre de Notifications Multi-Canaux](/fr/features/notification-center/).
- Consultez la protection 2FA de niveau `sudo` pour les redémarrages VPS dans [Recommandations de Sécurité](/fr/operations/security/).
- Surveillez les échéances d'expiration de vos VPS dans [Matrice d'Expiration & Renouvellement des Services](/fr/features/renewals/).
