---
title: Matrice d'Expiration & Renouvellement des Services
description: Surveillez les comptes à rebours d'expiration et les modes de renouvellement de tous vos serveurs dédiés et VPS.
sidebar:
  label: Renouvellements & Échéances
---

Lorsque vous gérez plusieurs dizaines de serveurs dédiés et VPS sur [différents comptes OVHcloud](/fr/configuration/multi-account/) (nécessite des [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/)), l'oubli d'une échéance en renouvellement manuel peut entraîner la résiliation définitive du serveur et la perte des données.

L'onglet **Services & Échéances** de la page **Compte, Commandes & SSH** (`/account-management?tab=services`, alimenté par `/api/ovh/account/services-overview`) agrège automatiquement `/dedicated/server/{name}/serviceInfos` et `/vps/{name}/serviceInfos` au sein d'une matrice triée par échéance. Le **Tableau de bord** propose également un raccourci d'accès rapide vers cet onglet.

## Niveaux d'Alerte d'Expiration

Les services sont triés par nombre de jours restants croissant (`daysLeft`) et classés en trois niveaux visuels :

| Niveau | Condition | Badge Visuel | Action Recommandée |
| :--- | :--- | :--- | :--- |
| **Critique** | `daysLeft <= 7` | Rouge (Critique) | Renouvelez immédiatement si le service est en mode manuel ou résiliation. |
| **Avertissement** | `8 <= daysLeft <= 30` | Ambre (Attention) | Vérifiez votre moyen de paiement ou la date de prochaine facturation. |
| **Sain** | `daysLeft > 30` | Vert (Normal) | Aucune action immédiate requise. |

## Modes de Renouvellement

Pour chaque serveur dédié et VPS, OVH Nexus analyse l'objet `renew` de `serviceInfos` :

- **Renouvellement Automatique (`automatic: true`)** : OVHcloud prélèvera automatiquement votre moyen de paiement par défaut selon la périodicité choisie (`period` en mois).
- **Renouvellement Manuel (`manualPayment: true`)** : Vous devez régler manuellement la facture de renouvellement avant la date d'`expiration`.
- **Résiliation à l'Échéance (`deleteAtExpiration: true`)** : La résiliation en fin de période est programmée ; le serveur sera libéré à la date d'expiration.

## Alertes d'Expiration (`service.expiring`)

Dans le [Centre de Notifications](/fr/features/notification-center/), activez l'événement `service.expiring` et réglez le **Seuil d'alerte avant expiration (`expiryDays`, `7` jours par défaut, plage `1–90` jours)**. OVH Nexus enverra une notification dès qu'un service entrera dans cette fenêtre.

## Guides Associés

- Configurez vos clés API régionales dans [Clés API OVHcloud](/fr/configuration/ovh-api-credentials/).
- Surveillez les renouvellements sur plusieurs comptes dans [Gestion Multi-Comptes](/fr/configuration/multi-account/).
- Activez les alertes `service.expiring` dans [Centre de Notifications Multi-Canaux](/fr/features/notification-center/).
- Pilotez vos serveurs dédiés dans [Contrôle des Serveurs Dédiés](/fr/features/dedicated-servers/) ou vos VPS dans [Flotte VPS & Surveillance de Stock](/fr/features/vps/).
