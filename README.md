# Oracle JD Edwards EnterpriseOne · Playwright & TypeScript

**Français** · [English](README.en.md)

[**Rapport interactif**](https://hocine.ca/JD-Edwards-Playwright-TS/) · [Présentation du projet](https://hocine.ca/projects/jd-edwards.html) · [Plan de tests](docs/plan-de-test.md)

J’ai automatisé des parcours dans **10 applications EnterpriseOne** avec Playwright, TypeScript et Chromium. Dans [TC036](tests/purchaseOrders.spec.ts), je suis une commande depuis sa création jusqu’à la vérification de la pièce fournisseur dans le grand livre. TC037 vérifie le rejet d’une réception qui dépasse la tolérance autorisée.

## Résultats du 18 décembre 2026

**62 cas · 61 réussis · 0 échec · 1 ignoré · 0 bloqué**

Le rapport regroupe le dernier résultat de chaque cas sur plusieurs exécutions. Les 52 tests de la suite principale et 9 des 10 contrôles techniques ont réussi. TC058 reste en attente d’une revue humaine pour vérifier si des identifiants apparaissent dans la vidéo.

## Démonstrations vidéo

Le rapport contient **54 vidéos et 54 captures**. Ouvrez un numéro de cas pour comparer le résultat attendu à celui observé.

- [TC036 · De la commande à la pièce fournisseur](https://hocine.ca/JD-Edwards-Playwright-TS/Videos/TC036_Procure_to_Pay_purchase_order_to_voucher_2026-12-18_22-46-10-921_d90e5243-419e-477f-891f-f7afa7dc7c7b.webm)
- [TC033 · Filtrer les commandes par fournisseur](https://hocine.ca/JD-Edwards-Playwright-TS/Videos/TC033_Filter_purchase_orders_by_supplier_2026-12-18_22-46-10-921_d90e5243-419e-477f-891f-f7afa7dc7c7b.webm)
- [TC037 · Rejeter une réception excessive](https://hocine.ca/JD-Edwards-Playwright-TS/Videos/TC037_Check_over_receipt_tolerance_2026-12-18_22-46-10-921_d90e5243-419e-477f-891f-f7afa7dc7c7b.webm)

[Historique des 458 vidéos](Test_Results/Published/README.md) · [Résultats par module](#results)

## Guide du projet

Ce projet teste l’interface web de l’ERP Oracle JD Edwards EnterpriseOne sur la démonstration anglaise de Steltix. Il couvre la connexion, le carnet d’adresses, les clients, les fournisseurs, les articles et les stocks, les achats, les ventes et la comptabilité fournisseurs et clients. Il vérifie aussi l’isolation des scénarios et la conservation des preuves après un échec. L’architecture, les conventions et les rapports reprennent ceux du projet SAP S/4HANA Playwright TS.

La suite principale regroupe **50 scénarios métier et 2 tests d’authentification**. Dix contrôles techniques s’exécutent séparément. Huit scénarios d’écriture créent des données fictives `QA_AUTO_` : ils s’exécutent avec `JDE_ALLOW_MUTATIONS=true` et sont déclarés **BLOQUÉS** sinon. TC058 demande une validation humaine.

### JD Edwards en bref

EnterpriseOne affiche chaque application dans un cadre `#e1menuAppIframe`. Les applications s’ouvrent par **Fast Path** (P01012, P4310…). Les formulaires de recherche « Work With … » combinent des filtres d’en-tête, une ligne QBE (*query by example*) au-dessus de la grille et le bouton **Find**. Les tests identifient les colonnes par leur titre anglais et lisent les données présentes au moment de l’exécution.

### Démarrage sous Windows

Utilise Node.js 24 LTS et PowerShell à la racine du projet. Choisis un environnement de démonstration autorisé et l’interface en anglais. Les scénarios de consultation n’enregistrent rien. Les huit scénarios d’écriture ne s’exécutent que si `JDE_ALLOW_MUTATIONS=true`.

1. Installe les dépendances et Chromium, puis vérifie le code et les 62 identifiants sans te connecter à JD Edwards.

```powershell
npm ci
npx playwright install chromium
npm run check
```

2. Crée la configuration locale uniquement si elle est absente.

```powershell
if (-not (Test-Path .env)) { Copy-Item exemple.env .env }
```

3. Dans `.env`, renseigne `JDE_URL` et, si besoin, `JDE_ENTRY_URL` (page de connexion directe). Pour la connexion automatique Steltix, garde `JDE_AUTO_LANGUAGE=English` : aucun identifiant n’est alors saisi. Sinon, renseigne `JDE_USER` et `JDE_PASSWORD`. `npm run config` vérifie ces prérequis.
4. Lance un premier test pour vérifier que P4310 s’ouvre par Fast Path.

```powershell
npm run cas -- TC030
```

### Sessions et confidentialité

Les tests de consultation partagent une session EnterpriseOne en mémoire par worker. Aucun état de session n’est écrit sur disque. Chaque scénario ferme ses formulaires avec **Cancel** ou **Close** après la capture des preuves, y compris après un échec. Les tests de connexion (TC001–TC006, TC061, TC062) utilisent un contexte vierge.

- **TC061** ouvre un contexte vierge et vérifie Navigator et la zone applicative. **TC062** se connecte, sélectionne *Sign Out* et vérifie le retour au formulaire.
- Garde `.env` privé : `JDE_URL` peut contenir un jeton de campagne. Les vidéos démarrent sur la page de connexion ou après authentification. Avec la connexion automatique, aucun identifiant n’est saisi. Les captures et vidéos ne sont ni masquées ni floutées et peuvent contenir des données de la démo. Vérifie les preuves avant tout partage et conserve les originaux en local. Seule la copie de démonstration dans `Test_Results/Published/` est publiée.

### Lire les résultats

Le tableau de bord local `Test_Results/index.html` présente le dernier résultat de chaque cas, toutes campagnes confondues, avec des cartes statistiques, les résultats par module, des filtres, l’attendu, l’observé, la cause des échecs et les liens vers les preuves. Les relances auxiliaires des contrôles et l’échec volontaire `PROBE055` sont exclus du bilan principal. Le taux de réussite vaut PASS / (PASS + FAIL). Les cas BLOQUÉS et ignorés n’y entrent pas.

Les grilles sont contrôlées sur les lignes chargées. Les données partagées de la démo peuvent changer. Reproduis un écart manuellement avant de le classer comme anomalie JD Edwards.

[Consulter les commandes](#commands) · [Voir les résultats](#results)

<a name="commands"></a>

## Commandes / Commands

| Commande / Command | Objectif | Purpose |
|---|---|---|
| `npm run cas` | Afficher le catalogue des 62 cas | Show all 62 cases |
| `npm run liste` | Lister les 52 tests principaux | List the 52 main tests |
| `npm run cas -- TC007` | Exécuter un cas, navigateur visible, le numéro seul est accepté | Run one case in a visible browser, also accepts a number |
| `npm test` | Exécuter les 52 tests avec un seul worker | Run the 52 tests with one worker |
| `npm run business` | Exécuter les 50 scénarios métier | Run the 50 business scenarios |
| `npm run login` / `npm run logout` | Tester la connexion ou la déconnexion | Test sign-in or sign-out |
| `npm run controles` | Exécuter les 10 contrôles | Run the 10 framework checks |
| `npm run liste:controles` | Lister les 10 contrôles | List the 10 framework checks |
| `npm run retest` | Relancer les échecs de la dernière suite principale | Retry failures from the last main run |
| `npm run config` | Vérifier Chromium et `.env` | Check Chromium and `.env` |
| `npm run check:reports` | Vérifier les liens et signatures des médias hors navigateur | Verify links and media signatures without a browser |
| `npm run check:public` | Rechercher des secrets dans les sources publiables | Scan publishable sources for secrets |
| `npm run report` | Reconstruire et ouvrir le tableau de bord, mettre à jour `docs/results.md` | Rebuild and open the dashboard, refresh `docs/results.md` |
| `npm run report:playwright` | Ouvrir un rapport Playwright natif | Open a native Playwright report |

### Modules / Test suites

| Cas / Cases | Application ou contrôle / App or check | Source | Commande / Command |
|---|---|---|---|
| TC001–TC006 | Sign-in page · Session | [Sign-in](tests/signIn.spec.ts) | `npm run signIn` |
| TC007–TC012 | P01012 Address Book | [Address Book](tests/addressBook.spec.ts) | `npm run addressBook` |
| TC013–TC017 | P03013 Customer Master | [Customers](tests/customers.spec.ts) | `npm run customers` |
| TC018–TC022 | P04012 Supplier Master | [Suppliers](tests/suppliers.spec.ts) | `npm run suppliers` |
| TC023–TC029 | P4101 Item Master · P41202 Item Availability | [Items](tests/items.spec.ts) | `npm run items` |
| TC030–TC037 | P4310 Purchase Orders · P4312 Receipts · P2P | [Purchase orders](tests/purchaseOrders.spec.ts) | `npm run purchaseOrders` |
| TC038–TC042 | P4210 Customer Service Inquiry | [Sales orders](tests/salesOrders.spec.ts) | `npm run salesOrders` |
| TC043–TC050 | P0411 Supplier Ledger · P03B2002 Customer Ledger | [Accounting](tests/accounting.spec.ts) | `npm run accounting` |
| TC051–TC060 | Contrôles techniques / Framework checks | [Contrôles / Checks](controles/) | `npm run controles` |
| TC061–TC062 | Connexion et déconnexion / Sign-in and sign-out | [Authentication](tests/auth.spec.ts) | `npm run auth` |

**Windows** — `demarrer.cmd` vérifie l’installation, puis lance un cas (1 à 62) ou, avec Entrée, toute la campagne et le tableau de bord. `controles/Lancer.cmd` ouvre le menu des contrôles. `Rapport.cmd` régénère et ouvre le tableau de bord.
**Windows** — `demarrer.cmd` checks the installation, then runs one case (1 to 62) or, on Enter, the whole campaign and the dashboard. Use `controles/Lancer.cmd` for the checks menu and `Rapport.cmd` to rebuild and open the dashboard.

### Scénarios d’écriture / Write scenarios

| Cas / Case | Écriture / Write | Nettoyage / Cleanup |
|---|---|---|
| TC012 | Adresse QA_AUTO_AB créée puis renommée / Address created then renamed (P01012) | Supprimée / Deleted |
| TC017 | Client QA_AUTO_CU, Hold Invoices (P01012, P03013) | Client et adresse supprimés / Customer and address deleted |
| TC021 | Fournisseur QA_AUTO_SU, Hold Payment = Y (P01012, P04012) | Fournisseur et adresse supprimés / Supplier and address deleted |
| TC022 | Fournisseur inconnu refusé sur une commande / Unknown supplier rejected on a PO (P4310) | Rien n’est enregistré / Nothing is saved |
| TC036 | Procure-to-Pay P4310 → P4312 → P43250 → P4314 → P0411 | Commande, réception et voucher conservés / Order, receipt and voucher kept |
| TC037 | Surréception refusée « Value Exceeds Tolerance » / Over-receipt rejected (P4312) | Commande ouverte conservée / Open order kept |
| TC042 | Commande de vente / Sales order (P4210) | Conservée / Kept |
| TC050 | Facture client de 100.00 / Customer invoice (P03B2002) | Conservée / Kept |

Ces cas utilisent uniquement des données fictives préfixées `QA_AUTO_` et les références de la démo listées dans `exemple.env` (dépôt M30, fournisseur 4343, client 1001…). Les documents comptables et logistiques ne sont pas supprimés : JD Edwards les conserve pour l’audit. Aucun paiement n’est effectué.
These cases use only fictitious `QA_AUTO_` data and the demo references listed in `exemple.env` (branch M30, supplier 4343, customer 1001…). Accounting and logistics documents are not deleted: JD Edwards keeps them for audit. No payment is made.

<a name="results"></a>

## Résultats / Results

| Indicateur / Indicator | Résultat réel / Actual |
|---|---:|
| Cas de test prévus / Planned cases | 62 |
| Cas exécutés (PASS + FAIL) / Executed | 61 |
| PASS | 61 |
| FAIL | 0 |
| SKIP | 1 |
| BLOCKED | 0 |
| Non exécutés / Not run | 0 |
| Taux de réussite / Pass rate | 100.0 % |
| Durée cumulée / Total duration | 20 min 51 s |
| Dernière exécution / Last run | 2026-12-18 22 h 47 min 06 s |
| Environnement / Environment | demo.steltix.com · Chromium |

## Par module / By module

| Module | Cas | PASS | FAIL | SKIP | BLOCKED | Non exécutés |
|---|---:|---:|---:|---:|---:|---:|
| Authentification | 8 | 8 | 0 | 0 | 0 | 0 |
| Address Book | 6 | 6 | 0 | 0 | 0 | 0 |
| Clients | 5 | 5 | 0 | 0 | 0 | 0 |
| Fournisseurs | 5 | 5 | 0 | 0 | 0 | 0 |
| Articles et stocks | 7 | 7 | 0 | 0 | 0 | 0 |
| Achats | 8 | 8 | 0 | 0 | 0 | 0 |
| Ventes | 5 | 5 | 0 | 0 | 0 | 0 |
| Comptabilité | 8 | 8 | 0 | 0 | 0 | 0 |
| Contrôles | 10 | 9 | 0 | 1 | 0 | 0 |

[Résultats détaillés / Full results](docs/results.md)

## Architecture et preuves / Architecture and evidence

| Ressource / Resource | Rôle | Role |
|---|---|---|
| [tests/](tests/) | Étapes et assertions métier | Business steps and assertions |
| [pages/](pages/) | Interactions avec EnterpriseOne (shell, Fast Path, formulaires Work With et de saisie, données QA) | EnterpriseOne page objects (shell, Fast Path, Work With and entry forms, QA data) |
| [fixtures/jde.ts](fixtures/jde.ts) | Sessions, preuves et nettoyage | Sessions, evidence and teardown |
| [controles/](controles/) | Contrôles techniques TC051–TC060 | Framework checks TC051–TC060 |
| [tools/](tools/) | Lanceur, catalogue, tableau de bord, contrôles hors navigateur | Launcher, catalog, dashboard, offline checks |
| [docs/cas.json](docs/cas.json) | Catalogue des 62 cas et ancien identifiant | 62-case catalog with legacy ID |
| [docs/results.md](docs/results.md) | Bilan agrégé généré | Generated aggregate results |

| Dossier / Folder | Contenu | Content |
|---|---|---|
| `Test_Results/Reports/` | Un rapport HTML par exécution de test | One HTML report per test execution |
| `Test_Results/Screenshots/` | Capture PNG finale `<ID>_<Titre>_<campagne>_<statut>.png` | Final PNG screenshot |
| `Test_Results/Videos/` | Vidéo WebM `<ID>_<Titre>_<campagne>.webm` | WebM video |
| `Test_Results/Traces/` | Trace Playwright des échecs (`npx playwright show-trace`) | Playwright trace of failures |
| `Test_Results/Playwright/` | Rapport HTML natif par campagne | Native HTML report per run |
| `Test_Results/index.html` | Tableau de bord | Dashboard |

Les liens sont relatifs. Le projet conserve les anciennes preuves. Avant d’archiver les dossiers ensemble hors de `Test_Results/`, vérifie les liens avec `npm run check:reports`. Les traces peuvent contenir des cookies et des en-têtes.
Links are relative. The project retains earlier evidence. Verify links with `npm run check:reports` before archiving the folders together outside `Test_Results/`. Traces may contain cookies and headers.
