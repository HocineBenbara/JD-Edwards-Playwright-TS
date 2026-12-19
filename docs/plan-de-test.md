# Plan de test EnterpriseOne

Le catalogue de référence est [cas.json](cas.json) : **62 cas** répartis comme dans le projet SAP S/4HANA Playwright TS.

| Plage | Contenu | Nombre |
|---|---|---:|
| TC001–TC050 | Scénarios métier, dont 6 de connexion et 8 écritures de données fictives | 50 |
| TC051–TC060 | Contrôles techniques (sessions, isolation, reprise, preuves) | 10 |
| TC061–TC062 | Connexion et déconnexion | 2 |

L’inventaire d’origine comptait 32 entrées (TC001–TC030, P2P-05 et P2P-06). Elles sont toutes conservées et renumérotées. La colonne `legacy` de cas.json et la matrice de [scenarios.md](scenarios.md) donnent la correspondance. Vingt scénarios de consultation et dix contrôles ont été ajoutés après exploration de la démo. Aucun scénario n’a été supprimé.

## Stratégie

- Exécuter en anglais sur Steltix avec Chromium, un seul worker et aucune relance automatique.
- Vérifier la connexion dans des contextes isolés, puis ouvrir les applications par Fast Path. Distinguer l’enveloppe web de la zone applicative en iframe.
- Identifier les colonnes par leur titre anglais. Les valeurs de référence sont lues pendant le test : la démo est partagée et ses données changent.
- Pour les filtres, prendre une valeur réelle dans la grille, filtrer, puis attendre que toutes les lignes chargées portent cette valeur.
- Consultation : ne jamais enregistrer, les formulaires de révision sont quittés par Cancel.
- Écriture (TC012, TC017, TC021, TC022, TC036, TC037, TC042, TC050) : uniquement avec `JDE_ALLOW_MUTATIONS=true`, sinon BLOQUÉ. Données fictives préfixées `QA_AUTO_` et horodatées, références de la démo dans `pages/qa.ts`. Chaque numéro attribué par JD Edwards est vérifié avant l’étape suivante. Les données de référence créées (adresses, clients, fournisseurs) sont supprimées en fin de test ; les documents (commandes, réceptions, vouchers, factures) sont conservés pour l’audit. Les erreurs JD Edwards ne sont jamais contournées ; seuls les avertissements standard sont acceptés par un second OK et consignés.
- Distinguer une erreur du script, une indisponibilité de la démo, un manque de données et une anomalie fonctionnelle. Un délai à lui seul ne démontre pas un défaut ERP.

## Entrée et sortie

Une URL autorisée et la page de connexion Steltix sont nécessaires. Chaque cas exécuté produit un rapport HTML, une capture PNG et une vidéo WebM, plus une trace en cas d’échec. Les statistiques du tableau de bord et de [results.md](results.md) sont calculées à partir des rapports.

La validation des écritures nécessite une instance dédiée, des données fictives QA_AUTO_, un contrôle AIS, des règles de tolérance connues et un nettoyage autorisé. Aucun paiement ne fait partie du périmètre. Non couverts : l’expiration naturelle de session, les écritures comptables et la conformité des codes de statut aux règles internes.
