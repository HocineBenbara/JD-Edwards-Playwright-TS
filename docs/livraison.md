# Livraison QA · Alignement sur le projet SAP S/4HANA

## Structure

Le projet suit désormais l’organisation de SAP-S4HANA-Playwright-TS : tout le code Playwright est à la racine (l’ancien dossier `playwright/` a été aplati), avec `pages/`, `tests/`, `fixtures/`, `controles/`, `tools/`, `docs/`, `Test_Results/`, `playwright.config.ts`, `rapport-jde.ts`, `results.ts`, `exemple.env`, `demarrer.cmd` et `Rapport.cmd`.

Les anciens résultats (identifiants d’avant la renumérotation) et les sorties de compilation sont archivés dans `.private-archive/legacy-2026-12-17/`, ignoré par Git. Les anciens rapports Playwright natifs de cette période restent dans `Test_Results/Playwright/` : le système a refusé de déplacer ces dossiers verrouillés.

## Fichiers créés

- `docs/cas.json` (catalogue des 62 cas), `docs/results.md` (généré)
- `fixtures/jde.ts` (remplace `fixtures/business.ts` et l’ancien `fixtures/jde.ts`)
- `tests/signIn.spec.ts`, `tests/addressBook.spec.ts`, `tests/customers.spec.ts`, `tests/suppliers.spec.ts`, `tests/items.spec.ts`, `tests/salesOrders.spec.ts`, `tests/accounting.spec.ts`
- `controles/config.ts`, `controles/controle.spec.ts`, `controles/preuves.ts`, `controles/probe.ts`, `controles/probe.config.ts`, `controles/Lancer.cmd`, `controles/README.md`
- `tools/cas.cjs`, `tools/check-cases.cjs`, `tools/report.cjs`, `tools/config.cjs`, `tools/public.cjs`
- `rapport-jde.ts`, `results.ts`, `playwright.config.ts` (réécrits sur le modèle SAP)

## Fichiers modifiés

- `README.md`, `.gitignore`, `.github/workflows/playwright.yml`, `demarrer.cmd`, `Rapport.cmd`, `exemple.env` (ex `.env.example`), `package.json`, `package-lock.json`, `tsconfig.json`
- `pages/Authentication.ts`, `pages/EnterpriseOne.ts`, `pages/Inquiry.ts`, `pages/Entry.ts` (formulaires de saisie), `pages/AddressBook.ts`, `pages/PurchaseOrders.ts`, `pages/qa.ts` (données de référence des écritures)
- `pages/env.ts`, `pages/selectors.ts`, `pages/assets.ts` (ex `src/` et `helpers/`) ; `pages/ais.ts` retiré : AIS n’est pas disponible sur la démo, les écritures sont vérifiées dans l’interface
- `tests/auth.spec.ts`, `tests/purchaseOrders.spec.ts`
- `docs/plan-de-test.md`, `docs/scenarios.md`

Fichiers retirés : `tests/inquiries.spec.ts`, `tests/blocked.spec.ts`, `tests/validation.spec.ts`, `tests/p2p.spec.ts` (contenus repris dans les fichiers par module), `helpers/inquiries.ts`, les anciens `controles/*.cjs` et `tools/rebuild.cjs` (archivés).

## Problèmes rencontrés et corrections

| Problème | Cause | Correction |
|---|---|---|
| Fast Path ignoré par intermittence | Commande envoyée pendant le chargement de la page d’accueil E1 | `openApp` vérifie le formulaire et renvoie Fast Path (3 essais) |
| Menu Navigator ou utilisateur refermé | Second clic sur un bouton bascule | Attente de l’ouverture avant tout nouveau clic |
| Filtres validés à tort ou en échec | Grille encore affichée avec les lignes précédentes | `expectOnly` attend activement que toutes les lignes portent la valeur |
| Colonnes éloignées introuvables (P0411, P03B2002) | La grille ne génère que les cellules visibles | Fenêtre élargie à 5 200 px avant Find, restaurée par la fixture |
| Test bloqué jusqu’au délai global | Action ou navigation sans délai propre | `actionTimeout` 30 s, `navigationTimeout` 60 s, attente bornée après connexion |
| Menu Row masqué dans la barre d’outils | Évolution de l’interface Steltix | TC032 ouvre Order Header par Select puis Cancel |
| Recherche par nom sans résultat | Noms stockés avec un caractère de tête invisible | Joker QBE `*nom*` et contrôle « contient » |
| P0411 sans « No records found. » | P0411 affiche une ligne vide | Résultat vide accepté sous ses deux formes observées, consigné dans le rapport |
| Next Status vide sur certaines ventes | Ligne terminée (Last Status 999) | Règle métier vérifiée : vide seulement après 999 |
| Filtre QBE perdu ou recherche vide à tort | Fast Path relancé sur un formulaire encore ouvert, qui se recharge pendant la saisie | Formulaires refermés (Cancel/Close) avant de rouvrir, valeur ressaisie jusqu’à ce qu’elle tienne, Find répété si l’enregistrement doit exister |
| Bouton Add masqué | Calque « Loading... » (`#OpenIndicatorFloatLyr`) pendant que le serveur travaille | Attente explicite de sa disparition (90 s) |
| Voucher ou facture lu en double | Ligne de total sans numéro de document | Montants lus uniquement sur les lignes du document |
| Vidéos petites dans un cadre gris | Captures de trace qui fixent la taille du screencast à 800 px | Traces sans captures (les snapshots DOM restent), fenêtre et vidéo en 1920 × 1080 |

## Limites

- Les huit scénarios d’écriture s’exécutent avec `JDE_ALLOW_MUTATIONS=true`, sur autorisation du propriétaire de l’environnement. Ils laissent des documents `QA_AUTO_` (commandes, réceptions, vouchers, factures), que JD Edwards conserve pour l’audit. Les formulaires personnels d’autres utilisateurs sont visibles sur la démo Steltix, qui semble donc partagée : à garder en tête avant chaque campagne d’écriture.
- TC037 dépend d’un article doté d’une tolérance de réception (210 sur M30). L’article 230 n’en a pas : une surréception y est acceptée.
- TC058 exige une revue humaine de la vidéo (`JDE_REVIEW=1`). Sans elle, le contrôle est ignoré, jamais déclaré réussi.
- Les captures et vidéos ne sont pas anonymisées automatiquement. Elles restent locales dans `Test_Results/`, ignoré par Git.
