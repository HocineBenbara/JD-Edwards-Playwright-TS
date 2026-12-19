> **Document historique.** Il décrit la validation du premier reporter (2 tests, médias synthétiques), avant l’alignement sur le projet SAP. La validation actuelle repose sur les contrôles TC051–TC060 et `npm run check:reports`. / *Historical document describing the first reporter; current validation relies on checks TC051–TC060 and `npm run check:reports`.*

# Validation de la révision / Reporting validation

## Vérifications réalisées

- Vérification TypeScript avec les versions de TypeScript et Playwright verrouillées dans le projet : réussie.
- Découverte Playwright : 2 tests (TC001 et TC002).
- Exécution sans configuration JDE : 2 tests ignorés, avec motifs explicites et rapports HTML; aucun accès à une instance ERP.
- Vérification indépendante du reporter avec des tests de simulation : un test réussi, un échec intentionnel, un test ignoré, puis une deuxième exécution réussie.
- Conservation de l'historique de deux exécutions, rapports par test, copie d'images PNG et de vidéos WebM synthétiques attachées, et trace ZIP Playwright d'un échec simulé.
- Vérification de l'existence de toutes les cibles des liens HTML du tableau de bord personnalisé et des rapports individuels : réussie.

## Limites

Le code de connexion, le parcours métier et la capture automatique d'une vraie page n'ont pas été validés sur une instance EnterpriseOne. Les sélecteurs initiaux restent des hypothèses; renseigner les champs vides sur l'instance cible. Le navigateur local n'était pas installé dans l'environnement de validation. Les médias de l'exemple sont exclusivement synthétiques et ne sont pas des preuves de tests fonctionnels JDE. Les dépendances de versions correspondantes étaient disponibles localement; une installation neuve avec `npm ci` n'a pas pu être vérifiée hors ligne. Exécuter les commandes d'installation de ce README sur le poste cible.

## English

TypeScript, test discovery, skip reporting, evidence copying, the two-run historical dashboard and all custom HTML evidence links were verified. Demo tests used synthetic media and an intentional failure. Real browser recording and actual JDE business behavior were not validated; a compatible Chromium installation and an authorized calibrated sandbox are required. A fresh npm installation could not be verified offline.
